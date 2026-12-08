// Pure helpers for importing transactions from CSV files.

const DELIMITERS = [",", ";", "\t"];

export const DATE_FORMATS = ["YYYY-MM-DD", "DD.MM.YYYY", "DD/MM/YYYY", "MM/DD/YYYY"];

export const IMPORT_FIELDS = ["date", "amount", "type", "note", "category", "account"];

function normalizeText(text) {
  return String(text ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

// Picks the delimiter that appears most often in the first line, ignoring quoted text.
function detectDelimiter(text) {
  const counts = new Map(DELIMITERS.map((delimiter) => [delimiter, 0]));
  let inQuotes = false;

  for (const char of text) {
    if (char === '"') inQuotes = !inQuotes;
    else if (!inQuotes && (char === "\n" || char === "\r")) break;
    else if (!inQuotes && counts.has(char)) counts.set(char, counts.get(char) + 1);
  }

  const [best, count] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  return count > 0 ? best : ",";
}

/**
 * Parses CSV text (RFC 4180 style: quoted fields, "" escapes, line breaks inside quotes).
 * The first non-empty line is the header. Empty lines are skipped.
 * Returns { headers, rows, delimiter }, rows being arrays of strings.
 */
export function parseCsv(text, { delimiter } = {}) {
  const source = String(text ?? "").replace(/^﻿/, "");
  const separator = delimiter ?? detectDelimiter(source);
  const records = [];
  let record = [];
  let field = "";
  let inQuotes = false;

  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];

    if (inQuotes) {
      if (char === '"' && source[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === separator) {
      record.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && source[index + 1] === "\n") index += 1;
      record.push(field);
      records.push(record);
      record = [];
      field = "";
    } else {
      field += char;
    }
  }

  if (field !== "" || record.length > 0) {
    record.push(field);
    records.push(record);
  }

  const nonEmpty = records.filter((item) => item.some((value) => value.trim() !== ""));
  const [headers = [], ...rows] = nonEmpty;

  return { headers: headers.map((header) => header.trim()), rows, delimiter: separator };
}

const HEADER_KEYWORDS = {
  date: ["data", "date", "data tranzactiei", "data operatiunii"],
  amount: ["suma", "amount", "valoare", "sum", "total"],
  type: ["tip", "type", "tip tranzactie"],
  note: ["descriere", "description", "detalii", "nota", "note", "beneficiar", "comerciant"],
  category: ["categorie", "category"],
  account: ["cont", "account"],
};

/**
 * Guesses which column feeds each field from the header names.
 * Returns { date, amount, type, note, category, account } with column indexes, or "" when unknown.
 */
export function guessColumnMapping(headers) {
  const normalized = headers.map(normalizeText);
  const used = new Set();
  const mapping = {};

  for (const field of IMPORT_FIELDS) {
    const keywords = HEADER_KEYWORDS[field];
    const exact = normalized.findIndex((header, index) => !used.has(index) && keywords.includes(header));
    const partial =
      exact === -1 ? normalized.findIndex((header, index) => !used.has(index) && keywords.some((keyword) => header.includes(keyword))) : exact;
    mapping[field] = partial === -1 ? "" : partial;
    if (partial !== -1) used.add(partial);
  }

  return mapping;
}

/**
 * Parses an amount such as "-1.234,56", "1,234.56" or "250 RON".
 * `decimal` is the decimal separator used by the file: "," or ".".
 * Returns a number or null.
 */
export function parseAmount(text, decimal = ",") {
  let value = String(text ?? "").replace(/[^\d,.\-+]/g, "");
  if (!/\d/.test(value)) return null;

  value = decimal === "," ? value.replace(/\./g, "").replace(",", ".") : value.replace(/,/g, "");
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

/**
 * Parses a date in one of DATE_FORMATS into "YYYY-MM-DD".
 * Returns null for text that does not match or for impossible dates (e.g. 31.11).
 */
export function parseDate(text, format = "YYYY-MM-DD") {
  const parts = String(text ?? "")
    .trim()
    .split(/[-./\s]+/)
    .filter(Boolean);
  if (parts.length < 3) return null;

  let year;
  let month;
  let day;
  if (format === "YYYY-MM-DD") [year, month, day] = parts;
  else if (format === "MM/DD/YYYY") [month, day, year] = parts;
  else [day, month, year] = parts;

  const y = Number(year);
  const m = Number(month);
  const d = Number(day);
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d) || String(year).length !== 4) return null;

  const date = new Date(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null;

  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

const TYPE_WORDS = {
  income: ["venit", "income", "credit", "intrare", "incasare"],
  expense: ["cheltuiala", "expense", "debit", "iesire", "plata"],
};

function parseType(text) {
  const value = normalizeText(text);
  if (!value) return null;
  if (TYPE_WORDS.income.some((word) => value.includes(word))) return "income";
  if (TYPE_WORDS.expense.some((word) => value.includes(word))) return "expense";
  return null;
}

function duplicateKey(date, amount, note) {
  return `${date}|${Math.round(Number(amount) * 100)}|${normalizeText(note)}`;
}

/**
 * Turns parsed CSV rows into transactions, with validation.
 * mapping: column index per field (from guessColumnMapping or the user).
 * options: { dateFormat, decimal, defaultAccountId, defaultCategoryIds: { income, expense },
 *            categories, accounts, existingTransactions }.
 * Without a type column, negative amounts are expenses and positive ones income.
 * Each item: { index, transaction, errors, warnings, duplicate }; `transaction` is null when there are errors.
 */
export function buildImportRows(rows, mapping, options) {
  const { dateFormat, decimal, defaultAccountId, defaultCategoryIds = {}, categories = [], accounts = [], existingTransactions = [] } = options;
  const existingKeys = new Set(existingTransactions.map((item) => duplicateKey(item.date, item.amount, item.note)));
  const cell = (row, field) => (mapping[field] === "" || mapping[field] == null ? "" : String(row[mapping[field]] ?? "").trim());

  return rows.map((row, index) => {
    const errors = [];
    const warnings = [];

    const date = parseDate(cell(row, "date"), dateFormat);
    if (!date) errors.push(`Dată invalidă: „${cell(row, "date") || "goală"}”.`);

    const rawAmount = parseAmount(cell(row, "amount"), decimal);
    if (rawAmount === null) errors.push(`Sumă invalidă: „${cell(row, "amount") || "goală"}”.`);
    else if (rawAmount === 0) errors.push("Suma este 0.");

    const typeText = cell(row, "type");
    const parsedType = parseType(typeText);
    if (typeText && !parsedType) warnings.push(`Tipul „${typeText}” nu e recunoscut; s-a folosit semnul sumei.`);
    const type = parsedType ?? (rawAmount !== null && rawAmount > 0 ? "income" : "expense");

    const categoryText = cell(row, "category");
    const matchedCategory = categoryText
      ? categories.find((category) => category.type === type && (normalizeText(category.name) === normalizeText(categoryText) || category.id === categoryText))
      : null;
    if (categoryText && !matchedCategory) warnings.push(`Categoria „${categoryText}” nu există; s-a folosit cea implicită.`);
    const categoryId = matchedCategory?.id ?? defaultCategoryIds[type] ?? "";
    if (!categoryId) errors.push("Nu există o categorie pentru acest tip.");

    const accountText = cell(row, "account");
    const matchedAccount = accountText
      ? accounts.find((account) => normalizeText(account.name) === normalizeText(accountText) || account.id === accountText)
      : null;
    if (accountText && !matchedAccount) warnings.push(`Contul „${accountText}” nu există; s-a folosit cel implicit.`);
    const accountId = matchedAccount?.id ?? defaultAccountId ?? "";
    if (!accountId) errors.push("Nu există un cont pentru acest rând.");

    const note = cell(row, "note").replace(/\s+/g, " ").slice(0, 120);
    const amount = rawAmount === null ? null : Math.round(Math.abs(rawAmount) * 100) / 100;

    const transaction = errors.length === 0 ? { date, type, amount, categoryId, accountId, note, tags: [] } : null;
    const duplicate = transaction ? existingKeys.has(duplicateKey(date, amount, note)) : false;

    return { index, transaction, errors, warnings, duplicate };
  });
}
