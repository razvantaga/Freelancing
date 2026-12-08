"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import FileDropzone from "./FileDropzone";
import ColumnMappingForm from "./ColumnMappingForm";
import ImportPreviewTable from "./ImportPreviewTable";
import accounts from "@/lib/data/accounts.json";
import categories from "@/lib/data/categories.json";
import transactions from "@/lib/data/transactions.json";
import { buildImportRows, guessColumnMapping, parseCsv } from "@/lib/csv";
import { getTotals } from "@/lib/finance";

const MAX_ROWS = 5000;

const steps = ["Încarcă fișierul", "Potrivește coloanele", "Verifică rândurile", "Gata"];

const formats = [
  { id: "csv", label: "CSV", description: "Extras de cont exportat din bancă sau din Excel.", available: true },
  { id: "xlsx", label: "Excel", description: "Fișiere .xlsx, direct din Excel.", available: false },
  { id: "pdf", label: "PDF", description: "Extrase de cont în format PDF.", available: false },
];

// Demo file in the format many Romanian banks export: semicolons, DD.MM.YYYY, decimal comma.
// It includes a duplicate of an existing transaction, two invalid rows and an unknown category.
const SAMPLE_CSV = [
  "Data;Descriere;Suma;Categorie;Cont",
  "02.12.2026;Mega Image;-184,35;Mâncare;Card Bancar",
  '03.12.2026;"Restaurant ""La Mama""";-142,00;Restaurante;Card Bancar',
  '04.12.2026;Proiect client;"2.450,00";Freelance;Card Bancar',
  "05.12.2026;Bilet tren;-89,50;Transport;Cash",
  "06.12.2026;Librărie;-73,90;Educație;Card Bancar",
  "07.12.2026;Spotify;-25,00;Abonamente;Card Bancar",
  "31.11.2026;Farmacie;-56,20;Sănătate;Card Bancar",
  "08.12.2026;Cadou;-;Shopping;Card Bancar",
].join("\n");

const categoriesById = new Map(categories.map((category) => [category.id, category]));
const accountsById = new Map(accounts.map((account) => [account.id, account]));

const defaultOptions = {
  dateFormat: "DD.MM.YYYY",
  decimal: ",",
  defaultAccountId: accounts[0]?.id ?? "",
  defaultCategoryIds: {
    // "Shopping" is the most generic expense category in the data; fall back to the first one.
    expense: (categories.find((category) => category.id === "shopping") ?? categories.find((category) => category.type === "expense"))?.id ?? "",
    income: categories.find((category) => category.type === "income")?.id ?? "",
  },
};

// Guesses the date format and decimal separator from the first rows, so most files need no changes.
function guessOptions(rows, mapping) {
  const sample = rows.slice(0, 20);
  const dates = mapping.date === "" ? [] : sample.map((row) => String(row[mapping.date] ?? "").trim());
  const amounts = mapping.amount === "" ? [] : sample.map((row) => String(row[mapping.amount] ?? "").trim());

  let dateFormat = defaultOptions.dateFormat;
  if (dates.some((value) => /^\d{4}-\d{1,2}-\d{1,2}/.test(value))) dateFormat = "YYYY-MM-DD";
  else if (dates.some((value) => /^\d{1,2}\/\d{1,2}\/\d{4}/.test(value))) dateFormat = "DD/MM/YYYY";

  const decimal = amounts.some((value) => /\.\d{1,2}$/.test(value) && !/,\d{1,2}$/.test(value)) ? "." : ",";

  return { ...defaultOptions, dateFormat, decimal };
}

function StepIndicator({ current }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
      {steps.map((label, index) => {
        const step = index + 1;
        const done = step < current;
        const active = step === current;
        return (
          <li key={label} className="flex items-center gap-2" aria-current={active ? "step" : undefined}>
            <span
              className={`flex size-7 items-center justify-center rounded-full text-xs font-semibold ${
                done ? "bg-primary text-primary-foreground" : active ? "bg-primary-soft text-primary ring-2 ring-primary" : "bg-surface-muted text-muted"
              }`}
            >
              {done ? "✓" : step}
            </span>
            <span className={active ? "font-medium text-foreground" : "text-muted"}>{label}</span>
            {step < steps.length && <Icon name="chevronRight" size={14} className="mx-1 text-muted" />}
          </li>
        );
      })}
    </ol>
  );
}

export default function ImportView() {
  const [step, setStep] = useState(1);
  const [fileName, setFileName] = useState("");
  const [parsed, setParsed] = useState(null);
  const [mapping, setMapping] = useState(null);
  const [options, setOptions] = useState(defaultOptions);
  const [mappingErrors, setMappingErrors] = useState({});
  const [selected, setSelected] = useState(new Set());
  const [fileError, setFileError] = useState("");
  const [isReading, setIsReading] = useState(false);
  const [result, setResult] = useState(null);
  // Template only: imported transactions live in memory for this page and are lost on reload.
  const [imported, setImported] = useState([]);

  const existingTransactions = useMemo(() => [...transactions, ...imported], [imported]);

  const previewRows = useMemo(() => {
    if (!parsed || !mapping || step < 3) return [];
    return buildImportRows(parsed.rows, mapping, { ...options, categories, accounts, existingTransactions });
  }, [parsed, mapping, options, step, existingTransactions]);

  function loadText(text, name) {
    const nextParsed = parseCsv(text);
    if (nextParsed.headers.length === 0) {
      setFileError("Fișierul nu are antet. Prima linie trebuie să conțină numele coloanelor.");
      return;
    }
    if (nextParsed.rows.length === 0) {
      setFileError("Fișierul are doar antet, fără rânduri de date.");
      return;
    }
    if (nextParsed.rows.length > MAX_ROWS) {
      setFileError(`Fișierul are ${nextParsed.rows.length} rânduri; limita este ${MAX_ROWS}.`);
      return;
    }

    const nextMapping = guessColumnMapping(nextParsed.headers);
    setFileError("");
    setFileName(name);
    setParsed(nextParsed);
    setMapping(nextMapping);
    setOptions(guessOptions(nextParsed.rows, nextMapping));
    setMappingErrors({});
    setStep(2);
  }

  async function handleFile(file) {
    setIsReading(true);
    try {
      loadText(await file.text(), file.name);
    } catch (error) {
      console.error("Could not read the import file.", error);
      setFileError("Fișierul nu a putut fi citit. Verifică dacă este un CSV text (UTF-8).");
    } finally {
      setIsReading(false);
    }
  }

  function goToPreview() {
    const errors = {};
    if (mapping.date === "") errors.date = "Alege coloana cu data.";
    if (mapping.amount === "") errors.amount = "Alege coloana cu suma.";
    setMappingErrors(errors);
    if (Object.keys(errors).length > 0) return;

    // Select every valid row except possible duplicates; the user can change this.
    const rows = buildImportRows(parsed.rows, mapping, { ...options, categories, accounts, existingTransactions });
    setSelected(new Set(rows.filter((row) => row.transaction && !row.duplicate).map((row) => row.index)));
    setStep(3);
  }

  function handleImport() {
    const chosen = previewRows.filter((row) => row.transaction && selected.has(row.index)).map((row) => ({ id: `import-${crypto.randomUUID()}`, ...row.transaction }));
    setImported((current) => [...current, ...chosen]);
    setResult({ count: chosen.length, skipped: previewRows.length - chosen.length, totals: getTotals(chosen), fileName });
    setStep(4);
  }

  function reset() {
    setStep(1);
    setFileName("");
    setParsed(null);
    setMapping(null);
    setOptions(defaultOptions);
    setSelected(new Set());
    setMappingErrors({});
    setFileError("");
    setResult(null);
  }

  function toggleRow(index) {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  const validCount = previewRows.filter((row) => row.transaction).length;
  const errorCount = previewRows.length - validCount;
  const duplicateCount = previewRows.filter((row) => row.duplicate).length;
  const selectedCount = previewRows.filter((row) => row.transaction && selected.has(row.index)).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Import</h2>
          <p className="mt-1 text-sm text-muted">Adaugă tranzacții dintr-un extras de cont, fără să le introduci manual.</p>
        </div>
        {step > 1 && step < 4 && (
          <Button variant="ghost" onClick={reset}>
            Renunță
          </Button>
        )}
      </div>

      <StepIndicator current={step} />

      {step === 1 && (
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="min-w-0 lg:col-span-2">
            <CardHeader title="Încarcă fișierul" description="Prima linie trebuie să conțină numele coloanelor." />
            <CardBody className="space-y-4">
              <FileDropzone disabled={isReading} onFile={handleFile} onError={setFileError} />
              {fileError && (
                <p role="alert" className="rounded-lg bg-expense-soft px-3 py-2 text-sm text-expense">
                  {fileError}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <span className="text-muted">Nu ai un fișier la îndemână?</span>
                <Button variant="secondary" size="sm" onClick={() => loadText(SAMPLE_CSV, "exemplu-extras.csv")}>
                  Încearcă cu un fișier exemplu
                </Button>
              </div>
            </CardBody>
          </Card>

          <Card className="min-w-0">
            <CardHeader title="Formate" />
            <CardBody>
              <ul className="space-y-3">
                {formats.map((format) => (
                  <li key={format.id} className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-xs font-semibold text-foreground">
                      {format.label}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-foreground">
                        {format.label}
                        <Badge tone={format.available ? "income" : "neutral"}>{format.available ? "Disponibil" : "În curând"}</Badge>
                      </p>
                      <p className="text-xs text-muted">{format.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </div>
      )}

      {step === 2 && parsed && (
        <Card>
          <CardHeader
            title="Potrivește coloanele"
            description={`${fileName} · ${parsed.rows.length} ${parsed.rows.length === 1 ? "rând" : "rânduri"} · separator „${parsed.delimiter === "\t" ? "tab" : parsed.delimiter}”`}
          />
          <CardBody className="space-y-6">
            <ColumnMappingForm
              headers={parsed.headers}
              sampleRow={parsed.rows[0]}
              mapping={mapping}
              options={options}
              categories={categories}
              accounts={accounts}
              errors={mappingErrors}
              onMappingChange={(field, value) => setMapping((current) => ({ ...current, [field]: value }))}
              onOptionsChange={(partial) => setOptions((current) => ({ ...current, ...partial }))}
            />
            <div className="flex justify-between gap-2 border-t border-border pt-4">
              <Button variant="secondary" icon="chevronLeft" onClick={reset}>
                Alt fișier
              </Button>
              <Button onClick={goToPreview}>Verifică rândurile</Button>
            </div>
          </CardBody>
        </Card>
      )}

      {step === 3 && (
        <Card className="min-w-0">
          <CardHeader
            title="Verifică rândurile"
            description="Rândurile cu erori nu pot fi importate. Posibilele duplicate sunt debifate."
            action={
              <div className="flex flex-wrap gap-1.5">
                <Badge tone="income">{validCount} valide</Badge>
                {duplicateCount > 0 && <Badge tone="warning">{duplicateCount} posibile duplicate</Badge>}
                {errorCount > 0 && <Badge tone="expense">{errorCount} cu erori</Badge>}
              </div>
            }
          />
          <div className="mt-4">
            <ImportPreviewTable
              rows={previewRows}
              rawRows={parsed.rows}
              selected={selected}
              categoriesById={categoriesById}
              accountsById={accountsById}
              onToggle={toggleRow}
              onToggleAll={(checked) => setSelected(checked ? new Set(previewRows.filter((row) => row.transaction).map((row) => row.index)) : new Set())}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-4">
            <Button variant="secondary" icon="chevronLeft" onClick={() => setStep(2)}>
              Înapoi la coloane
            </Button>
            <Button icon="import" disabled={selectedCount === 0} onClick={handleImport}>
              Importă {selectedCount} {selectedCount === 1 ? "tranzacție" : "tranzacții"}
            </Button>
          </div>
        </Card>
      )}

      {step === 4 && result && (
        <Card>
          <CardBody className="flex flex-col items-center gap-4 py-10 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-income-soft text-xl text-income">✓</span>
            <div>
              <p className="text-lg font-semibold text-foreground">
                {result.count} {result.count === 1 ? "tranzacție importată" : "tranzacții importate"}
              </p>
              <p className="mt-1 text-sm text-muted">
                din {result.fileName}
                {result.skipped > 0 && ` · ${result.skipped} ${result.skipped === 1 ? "rând sărit" : "rânduri sărite"}`}
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-6 text-sm">
              <div>
                <dt className="text-xs text-muted">Venituri</dt>
                <dd className="mt-0.5 font-medium">
                  <Amount value={result.totals.income} type="income" signed />
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Cheltuieli</dt>
                <dd className="mt-0.5 font-medium">
                  <Amount value={result.totals.expense} type="expense" signed />
                </dd>
              </div>
            </dl>
            <p className="max-w-md text-xs text-muted">
              Șablon: tranzacțiile importate rămân doar pe această pagină, până la reîncărcare, și nu apar încă în lista de tranzacții.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="secondary" onClick={reset}>
                Importă alt fișier
              </Button>
              <Link
                href="/transactions"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
              >
                Mergi la Tranzacții
              </Link>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
