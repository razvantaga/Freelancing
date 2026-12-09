// Detects unusual transactions: amounts far above a category's typical level, and likely duplicates.

import { getDaysBetween, shiftMonth, toMonthKey } from "@/lib/finance";
import { mean, median, medianAbsoluteDeviation, robustZScore } from "@/lib/stats";

// With MAD = 0, Iglewicz & Hoaglin scale the mean absolute deviation by 1.253314 instead.
const MEAN_AD_SCALE = 1.253314;
// Converts MAD to a standard-deviation-like spread for display (consistent for normal data).
const MAD_TO_SIGMA = 1.4826;

// Price-change rules: at least 3 earlier payments (looking at the last 6) that varied by at most 2%,
// and a new amount at least 5% away from their median; 20% or more is a high-severity change.
const PRICE_HISTORY_MIN = 3;
const PRICE_HISTORY_MAX = 6;
const FIXED_PRICE_TOLERANCE = 0.02;
const PRICE_CHANGE_MIN = 0.05;
const PRICE_CHANGE_HIGH = 0.2;

function normalizeNote(text) {
  return String(text ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

// Robust scale of a category: how many currency units one "unit" of score represents.
function getCategoryScale(amounts, center) {
  const mad = medianAbsoluteDeviation(amounts);
  if (mad > 0) return { mad, score: (amount) => robustZScore(amount, center, mad), unit: mad / 0.6745, spread: mad * MAD_TO_SIGMA };

  const meanAbsoluteDeviation = mean(amounts.map((amount) => Math.abs(amount - center)));
  if (meanAbsoluteDeviation > 0) {
    const unit = MEAN_AD_SCALE * meanAbsoluteDeviation;
    return { mad: 0, score: (amount) => (amount - center) / unit, unit, spread: unit };
  }

  // Every amount is identical: nothing can stand out.
  return { mad: 0, score: () => null, unit: null, spread: 0 };
}

/**
 * Finds unusual transactions in the `windowMonths` months that end with the month of `untilKey`
 * ("YYYY-MM-DD"). Three kinds of findings:
 * - "amount": an expense whose modified z-score within its category is at least `threshold`
 *   (only unusually large amounts; small ones are not a concern). Categories with fewer than
 *   `minSamples` expenses in the window are skipped.
 * - "duplicate": same account, type, amount and description within `duplicateDays` days.
 * - "priceChange": a payment with a steady price (same category and description) whose amount changed;
 *   earlier payments before the window count as history.
 *
 * Returns { windowFrom, windowTo, threshold, highThreshold, transactionsAnalyzed, items, categoryStats }.
 * items: { id, type, transactionId, duplicateOfId?, date, note, categoryId, accountId, amount,
 *          median?, score?, previousAmount?, change? (percent), severity: "high" | "medium" }, most severe first.
 * categoryStats: { categoryId, count, median, mad, spread, limit, skipped }, `limit` being the amount
 * from which an expense is flagged (null when the category is skipped or has no spread).
 */
export function detectAnomalies(
  transactions,
  categories,
  { untilKey, windowMonths = 12, threshold = 3.5, highThreshold = 6, minSamples = 8, duplicateDays = 3 } = {}
) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(untilKey ?? "")) return null;

  const [year, month] = untilKey.split("-").map(Number);
  const first = shiftMonth(year, month - 1, -(windowMonths - 1));
  const windowFrom = `${toMonthKey(first.year, first.month)}-01`;
  const windowTo = untilKey;
  const inWindow = transactions.filter((transaction) => transaction.date >= windowFrom && transaction.date <= windowTo);

  const items = [];
  const categoryStats = [];
  let transactionsAnalyzed = 0;

  for (const category of categories.filter((item) => item.type === "expense")) {
    const expenses = inWindow.filter((transaction) => transaction.type === "expense" && transaction.categoryId === category.id);
    const amounts = expenses.map((transaction) => Number(transaction.amount)).filter(Number.isFinite);

    if (amounts.length < minSamples) {
      categoryStats.push({ categoryId: category.id, count: amounts.length, median: median(amounts), mad: null, spread: null, limit: null, skipped: true });
      continue;
    }

    transactionsAnalyzed += amounts.length;
    const center = median(amounts);
    const scale = getCategoryScale(amounts, center);
    categoryStats.push({
      categoryId: category.id,
      count: amounts.length,
      median: center,
      mad: scale.mad,
      spread: scale.spread,
      limit: scale.unit === null ? null : center + threshold * scale.unit,
      skipped: false,
    });

    for (const transaction of expenses) {
      const score = scale.score(Number(transaction.amount));
      if (score === null || score < threshold) continue;
      items.push({
        id: `amount-${transaction.id}`,
        type: "amount",
        transactionId: transaction.id,
        date: transaction.date,
        note: transaction.note,
        categoryId: transaction.categoryId,
        accountId: transaction.accountId,
        amount: Number(transaction.amount),
        median: center,
        score,
        severity: score >= highThreshold ? "high" : "medium",
      });
    }
  }

  // Duplicates: group identical movements, then compare each with the previous one in date order.
  const groups = new Map();
  for (const transaction of inWindow) {
    const key = [transaction.accountId, transaction.type, Math.round(Number(transaction.amount) * 100), normalizeNote(transaction.note)].join("|");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(transaction);
  }
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    const sorted = [...group].sort((a, b) => a.date.localeCompare(b.date) || String(a.id).localeCompare(String(b.id)));
    for (let index = 1; index < sorted.length; index += 1) {
      const previous = sorted[index - 1];
      const current = sorted[index];
      if (getDaysBetween(previous.date, current.date) > duplicateDays) continue;
      items.push({
        id: `duplicate-${current.id}`,
        type: "duplicate",
        transactionId: current.id,
        duplicateOfId: previous.id,
        date: current.date,
        note: current.note,
        categoryId: current.categoryId,
        accountId: current.accountId,
        amount: Number(current.amount),
        severity: current.date === previous.date ? "high" : "medium",
      });
    }
  }

  // Price changes: a payment that used to cost the same every time (e.g. a subscription) now
  // costs noticeably more or less. Category-level scores miss these when a category mixes
  // several fixed payments, so each description is compared with its own recent history.
  const byPayee = new Map();
  for (const transaction of transactions) {
    if (transaction.type !== "expense" || !normalizeNote(transaction.note)) continue;
    const key = `${transaction.categoryId}|${normalizeNote(transaction.note)}`;
    if (!byPayee.has(key)) byPayee.set(key, []);
    byPayee.get(key).push(transaction);
  }
  for (const history of byPayee.values()) {
    const sorted = [...history].sort((a, b) => a.date.localeCompare(b.date));
    for (let index = PRICE_HISTORY_MIN; index < sorted.length; index += 1) {
      const current = sorted[index];
      if (current.date < windowFrom || current.date > windowTo) continue;

      const previous = sorted.slice(Math.max(0, index - PRICE_HISTORY_MAX), index).map((transaction) => Number(transaction.amount));
      const usual = median(previous);
      const isFixedPrice = usual > 0 && (Math.max(...previous) - Math.min(...previous)) / usual <= FIXED_PRICE_TOLERANCE;
      const change = usual > 0 ? (Number(current.amount) - usual) / usual : 0;
      if (!isFixedPrice || Math.abs(change) < PRICE_CHANGE_MIN) continue;

      items.push({
        id: `price-${current.id}`,
        type: "priceChange",
        transactionId: current.id,
        date: current.date,
        note: current.note,
        categoryId: current.categoryId,
        accountId: current.accountId,
        amount: Number(current.amount),
        previousAmount: usual,
        change: change * 100,
        severity: Math.abs(change) >= PRICE_CHANGE_HIGH ? "high" : "medium",
      });
    }
  }

  const severityOrder = { high: 0, medium: 1 };
  items.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity] || (b.score ?? 0) - (a.score ?? 0) || b.date.localeCompare(a.date));

  return { windowFrom, windowTo, threshold, highThreshold, transactionsAnalyzed, items, categoryStats };
}
