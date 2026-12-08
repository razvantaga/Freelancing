// Pure helpers for financial calculations. Months are 0-based (0 = January).

const longMonthFormatter = new Intl.DateTimeFormat("ro-RO", { month: "long", year: "numeric" });
const shortMonthFormatter = new Intl.DateTimeFormat("ro-RO", { month: "short" });

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function toMonthKey(year, month) {
  return `${year}-${String(month + 1).padStart(2, "0")}`;
}

export function shiftMonth(year, month, offset) {
  const date = new Date(year, month + offset, 1);
  return { year: date.getFullYear(), month: date.getMonth() };
}

export function formatMonthLabel(year, month) {
  return capitalize(longMonthFormatter.format(new Date(year, month, 1)));
}

export function formatShortMonthLabel(year, month) {
  return capitalize(shortMonthFormatter.format(new Date(year, month, 1)).replace(".", ""));
}

export function filterByMonth(transactions, year, month) {
  const prefix = `${toMonthKey(year, month)}-`;
  return transactions.filter((transaction) => transaction.date.startsWith(prefix));
}

/** Transactions of a month up to and including `lastDay`, used to compare partial months fairly. */
export function filterByMonthToDay(transactions, year, month, lastDay) {
  return filterByMonth(transactions, year, month).filter((transaction) => Number(transaction.date.slice(8, 10)) <= lastDay);
}

function normalizeText(text) {
  return String(text ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

/**
 * Filters transactions. Every criterion is optional; empty values are ignored.
 * - search: matched against note and tags, case- and diacritic-insensitive
 * - type: "income" | "expense"
 * - categoryId, accountId
 * - dateFrom, dateTo: "YYYY-MM-DD", inclusive
 * - minAmount, maxAmount: numbers, inclusive
 */
export function filterTransactions(transactions, filters = {}) {
  const search = normalizeText(filters.search).trim();
  const minAmount = filters.minAmount === "" || filters.minAmount == null ? null : Number(filters.minAmount);
  const maxAmount = filters.maxAmount === "" || filters.maxAmount == null ? null : Number(filters.maxAmount);

  return transactions.filter((transaction) => {
    if (filters.type && transaction.type !== filters.type) return false;
    if (filters.categoryId && transaction.categoryId !== filters.categoryId) return false;
    if (filters.accountId && transaction.accountId !== filters.accountId) return false;
    if (filters.dateFrom && transaction.date < filters.dateFrom) return false;
    if (filters.dateTo && transaction.date > filters.dateTo) return false;

    const amount = Number(transaction.amount) || 0;
    if (minAmount !== null && !Number.isNaN(minAmount) && amount < minAmount) return false;
    if (maxAmount !== null && !Number.isNaN(maxAmount) && amount > maxAmount) return false;

    if (search) {
      const haystack = normalizeText(`${transaction.note ?? ""} ${(transaction.tags ?? []).join(" ")}`);
      if (!haystack.includes(search)) return false;
    }

    return true;
  });
}

function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

export function getTotals(transactions) {
  let income = 0;
  let expense = 0;

  for (const transaction of transactions) {
    const amount = Number(transaction.amount) || 0;
    if (transaction.type === "income") income += amount;
    else if (transaction.type === "expense") expense += amount;
  }

  const net = income - expense;
  // Savings rate is undefined without income, so it is reported as null.
  const savingsRate = income > 0 ? (net / income) * 100 : null;

  return { income: roundMoney(income), expense: roundMoney(expense), net: roundMoney(net), savingsRate };
}

/**
 * Balance of all accounts at the end of the given month: initial balances plus
 * every transaction up to that month. Only RON accounts are counted until
 * currency conversion exists.
 */
export function getBalanceAtMonthEnd(transactions, accounts, year, month, currency = "RON") {
  const lastKey = toMonthKey(year, month);
  const accountIds = new Set(accounts.filter((account) => account.currency === currency).map((account) => account.id));

  const initial = accounts
    .filter((account) => accountIds.has(account.id))
    .reduce((sum, account) => sum + (Number(account.initialBalance) || 0), 0);

  const movements = transactions
    .filter((transaction) => accountIds.has(transaction.accountId) && transaction.date.slice(0, 7) <= lastKey)
    .reduce((sum, transaction) => {
      const amount = Number(transaction.amount) || 0;
      return transaction.type === "income" ? sum + amount : transaction.type === "expense" ? sum - amount : sum;
    }, 0);

  return roundMoney(initial + movements);
}

export function getCategoryBreakdown(transactions, categories, type = "expense") {
  const totals = new Map();

  for (const transaction of transactions) {
    if (transaction.type !== type) continue;
    totals.set(transaction.categoryId, (totals.get(transaction.categoryId) ?? 0) + (Number(transaction.amount) || 0));
  }

  const grandTotal = [...totals.values()].reduce((sum, value) => sum + value, 0);

  return [...totals.entries()]
    .map(([categoryId, value]) => {
      const category = categories.find((item) => item.id === categoryId);
      return {
        id: categoryId,
        name: category?.name ?? "Necategorizat",
        color: category?.color ?? "#94a3b8",
        value: roundMoney(value),
        percent: grandTotal > 0 ? (value / grandTotal) * 100 : 0,
      };
    })
    .sort((a, b) => b.value - a.value);
}

/** Income and expense per month for `count` months ending with the given month. */
export function getMonthlySeries(transactions, year, month, count) {
  const series = [];

  for (let offset = count - 1; offset >= 0; offset -= 1) {
    const target = shiftMonth(year, month, -offset);
    const { income, expense } = getTotals(filterByMonth(transactions, target.year, target.month));
    series.push({
      key: toMonthKey(target.year, target.month),
      label: formatShortMonthLabel(target.year, target.month),
      income,
      expense,
    });
  }

  return series;
}

/** Percentage change between two values, or null when there is no base to compare with. */
export function getPercentChange(current, previous) {
  if (!previous) return null;
  return ((current - previous) / Math.abs(previous)) * 100;
}

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

// How many times per month a recurring rule happens on average.
const RECURRENCE_PER_MONTH = {
  weekly: 52 / 12,
  monthly: 1,
  yearly: 1 / 12,
};

function parseDateKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toDateKey(date) {
  return `${toMonthKey(date.getFullYear(), date.getMonth())}-${String(date.getDate()).padStart(2, "0")}`;
}

function isValidRule(rule) {
  return Boolean(rule && DATE_KEY_PATTERN.test(rule.startDate ?? "") && RECURRENCE_PER_MONTH[rule.frequency]);
}

/** Moves a "YYYY-MM-DD" date by a number of days. */
export function shiftDateKey(key, days) {
  const date = parseDateKey(key);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

/** Whole days from one "YYYY-MM-DD" date to another (negative when `to` is earlier). */
export function getDaysBetween(fromKey, toKey) {
  return Math.round((parseDateKey(toKey) - parseDateKey(fromKey)) / MS_PER_DAY);
}

// The n-th occurrence of a rule, counted from its start date. Monthly and yearly rules
// keep the start day and fall back to the last day of shorter months.
function getOccurrence(rule, index) {
  const start = parseDateKey(rule.startDate);
  if (rule.frequency === "weekly") {
    return toDateKey(new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7 * index));
  }

  const monthOffset = rule.frequency === "yearly" ? 12 * index : index;
  const target = new Date(start.getFullYear(), start.getMonth() + monthOffset, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return toDateKey(new Date(target.getFullYear(), target.getMonth(), Math.min(start.getDate(), lastDay)));
}

/**
 * Occurrences of a recurring rule between two "YYYY-MM-DD" dates, inclusive.
 * Rule: { frequency: "weekly" | "monthly" | "yearly", startDate, endDate? }.
 * Returns an empty list for an invalid rule or range.
 */
export function getOccurrencesBetween(rule, fromKey, toKey) {
  if (!isValidRule(rule) || !DATE_KEY_PATTERN.test(fromKey ?? "") || !DATE_KEY_PATTERN.test(toKey ?? "")) return [];

  const dates = [];
  for (let index = 0; ; index += 1) {
    const date = getOccurrence(rule, index);
    if (date > toKey || (rule.endDate && date > rule.endDate)) break;
    if (date >= fromKey) dates.push(date);
  }
  return dates;
}

/** First occurrence on or after `fromKey`, or null when the rule has ended or is invalid. */
export function getNextOccurrence(rule, fromKey) {
  if (!isValidRule(rule) || !DATE_KEY_PATTERN.test(fromKey ?? "")) return null;

  for (let index = 0; ; index += 1) {
    const date = getOccurrence(rule, index);
    if (rule.endDate && date > rule.endDate) return null;
    if (date >= fromKey) return date;
  }
}

/** Average monthly amount of a recurring rule (e.g. a yearly payment divided by 12). */
export function getMonthlyEquivalent(rule) {
  const perMonth = RECURRENCE_PER_MONTH[rule?.frequency];
  if (!perMonth) return 0;
  return roundMoney((Number(rule.amount) || 0) * perMonth);
}

// Adds every transaction and transfer dated within [fromKey, toKey] to the per-account
// inflow/outflow totals. Empty bounds are open. Unknown accounts are ignored.
function collectAccountFlows(accounts, transactions, transfers, fromKey, toKey) {
  const flows = Object.fromEntries(accounts.map((account) => [account.id, { inflow: 0, outflow: 0 }]));
  const inRange = (date) => (!fromKey || date >= fromKey) && (!toKey || date <= toKey);

  for (const transaction of transactions) {
    const flow = flows[transaction.accountId];
    if (!flow || !inRange(transaction.date)) continue;
    const amount = Number(transaction.amount) || 0;
    if (transaction.type === "income") flow.inflow += amount;
    else if (transaction.type === "expense") flow.outflow += amount;
  }

  for (const transfer of transfers) {
    if (!inRange(transfer.date)) continue;
    const amount = Number(transfer.amount) || 0;
    // Transfers between currencies store what arrived in `toAmount`.
    const received = transfer.toAmount == null ? amount : Number(transfer.toAmount) || 0;
    if (flows[transfer.fromAccountId]) flows[transfer.fromAccountId].outflow += amount;
    if (flows[transfer.toAccountId]) flows[transfer.toAccountId].inflow += received;
  }

  return flows;
}

/**
 * Balance of each account on a "YYYY-MM-DD" date (inclusive): initial balance plus
 * income, minus expenses, with transfers in and out. Each balance is in the account's
 * own currency. Returns { [accountId]: number }.
 */
export function getAccountBalances(accounts, transactions, transfers, untilKey) {
  const flows = collectAccountFlows(accounts, transactions, transfers, "", untilKey);
  return Object.fromEntries(
    accounts.map((account) => [
      account.id,
      roundMoney((Number(account.initialBalance) || 0) + flows[account.id].inflow - flows[account.id].outflow),
    ])
  );
}

/** Money in and out of each account between two "YYYY-MM-DD" dates, inclusive. Returns { [accountId]: { inflow, outflow } }. */
export function getAccountFlows(accounts, transactions, transfers, fromKey, toKey) {
  const flows = collectAccountFlows(accounts, transactions, transfers, fromKey, toKey);
  return Object.fromEntries(
    Object.entries(flows).map(([id, flow]) => [id, { inflow: roundMoney(flow.inflow), outflow: roundMoney(flow.outflow) }])
  );
}

/**
 * Per-category statistics for one month, for categories of the given type.
 * - total, count: amount and number of transactions in the month
 * - percent: share of the month's total for that type
 * - average: mean monthly amount over the `months` months before it
 * - changeVsAverage: percent difference from that average, or null without history
 * Returns items sorted by total, largest first.
 */
export function getCategoryStats(transactions, categories, year, month, { type = "expense", months = 6 } = {}) {
  const currentKey = toMonthKey(year, month);
  const first = shiftMonth(year, month, -months);
  const firstKey = toMonthKey(first.year, first.month);
  const stats = new Map(
    categories
      .filter((category) => category.type === type)
      .map((category) => [category.id, { total: 0, count: 0, historyTotal: 0 }])
  );

  for (const transaction of transactions) {
    if (transaction.type !== type) continue;
    const entry = stats.get(transaction.categoryId);
    if (!entry) continue;

    const key = transaction.date.slice(0, 7);
    const amount = Number(transaction.amount) || 0;
    if (key === currentKey) {
      entry.total += amount;
      entry.count += 1;
    } else if (key >= firstKey && key < currentKey) {
      entry.historyTotal += amount;
    }
  }

  const grandTotal = [...stats.values()].reduce((sum, entry) => sum + entry.total, 0);

  return categories
    .filter((category) => stats.has(category.id))
    .map((category) => {
      const entry = stats.get(category.id);
      const average = months > 0 ? entry.historyTotal / months : 0;
      return {
        id: category.id,
        name: category.name,
        color: category.color ?? "#94a3b8",
        total: roundMoney(entry.total),
        count: entry.count,
        percent: grandTotal > 0 ? (entry.total / grandTotal) * 100 : 0,
        average: roundMoney(average),
        changeVsAverage: getPercentChange(entry.total, average),
      };
    })
    .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name, "ro"));
}

const BUDGET_WARNING_PERCENT = 80;

/**
 * Progress of monthly budgets in one month. Budget: { id, categoryId, limit }.
 * `dayOfMonth` is the current day when the month is in progress: it enables the
 * linear end-of-month projection and the safe daily spend. Leave it null for a past month.
 * Each item: { budgetId, categoryId, limit, spent, remaining, percent, status,
 * projected, projectedPercent, safeDailySpend }; status is "ok" | "warning" | "over".
 */
export function getBudgetProgress(budgets, transactions, year, month, { dayOfMonth = null } = {}) {
  const monthTransactions = filterByMonth(transactions, year, month).filter((transaction) => transaction.type === "expense");
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const inProgress = Number.isInteger(dayOfMonth) && dayOfMonth >= 1 && dayOfMonth <= daysInMonth;

  return budgets.map((budget) => {
    const limit = Number(budget.limit) || 0;
    const spent = monthTransactions
      .filter((transaction) => transaction.categoryId === budget.categoryId)
      .reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);
    const remaining = limit - spent;
    const percent = limit > 0 ? (spent / limit) * 100 : null;

    // Linear projection: the pace so far continues for the rest of the month.
    const projected = inProgress ? (spent / dayOfMonth) * daysInMonth : null;
    const projectedPercent = projected !== null && limit > 0 ? (projected / limit) * 100 : null;
    const daysLeft = inProgress ? daysInMonth - dayOfMonth + 1 : 0;
    const safeDailySpend = inProgress ? Math.max(0, remaining) / daysLeft : null;

    let status = "ok";
    if (spent > limit) status = "over";
    else if ((percent ?? 0) >= BUDGET_WARNING_PERCENT || (projected ?? 0) > limit) status = "warning";

    return {
      budgetId: budget.id,
      categoryId: budget.categoryId,
      limit: roundMoney(limit),
      spent: roundMoney(spent),
      remaining: roundMoney(remaining),
      percent,
      status,
      projected: projected === null ? null : roundMoney(projected),
      projectedPercent,
      safeDailySpend: safeDailySpend === null ? null : roundMoney(safeDailySpend),
    };
  });
}

/**
 * Progress of a savings goal on a "YYYY-MM-DD" date.
 * Goal: { target, saved, deadline: "YYYY-MM-DD", monthlyContribution }.
 * Contributions are counted per month, the current month included.
 * Returns { percent, remaining, monthsLeft, requiredMonthly, projectedMonth, status } where
 * projectedMonth is { year, month } at the current contribution (or null) and status is
 * "completed" | "overdue" | "onTrack" | "behind".
 */
export function getGoalProgress(goal, todayKey) {
  const target = Number(goal?.target) || 0;
  const saved = Number(goal?.saved) || 0;
  const contribution = Number(goal?.monthlyContribution) || 0;
  const remaining = Math.max(0, target - saved);
  const percent = target > 0 ? (saved / target) * 100 : null;

  const hasDates = DATE_KEY_PATTERN.test(todayKey ?? "") && DATE_KEY_PATTERN.test(goal?.deadline ?? "");
  const today = hasDates ? parseDateKey(todayKey) : null;
  const deadline = hasDates ? parseDateKey(goal.deadline) : null;
  const isOverdue = hasDates && goal.deadline < todayKey;
  const monthsLeft = hasDates && !isOverdue
    ? (deadline.getFullYear() - today.getFullYear()) * 12 + deadline.getMonth() - today.getMonth() + 1
    : 0;

  const requiredMonthly = remaining > 0 && monthsLeft > 0 ? roundMoney(remaining / monthsLeft) : remaining > 0 ? null : 0;

  let projectedMonth = null;
  if (today && remaining > 0 && contribution > 0) {
    projectedMonth = shiftMonth(today.getFullYear(), today.getMonth(), Math.ceil(remaining / contribution) - 1);
  }

  let status = "behind";
  if (target > 0 && saved >= target) status = "completed";
  else if (isOverdue) status = "overdue";
  else if (requiredMonthly !== null && contribution >= requiredMonthly) status = "onTrack";

  return { percent, remaining: roundMoney(remaining), monthsLeft, requiredMonthly, projectedMonth, status };
}

/**
 * Amount per category and month for `count` months ending with the given month,
 * for one transaction type. Categories with nothing in the range are left out.
 * Returns { months: [{ key, label }], rows: [{ id, name, color, values, total, average }],
 * totals: number[] (per month), grandTotal }. Rows are sorted by total, largest first.
 */
export function getCategoryMonthMatrix(transactions, categories, year, month, count, type = "expense") {
  const months = [];
  for (let offset = count - 1; offset >= 0; offset -= 1) {
    const target = shiftMonth(year, month, -offset);
    months.push({ key: toMonthKey(target.year, target.month), label: formatShortMonthLabel(target.year, target.month) });
  }
  const monthIndex = new Map(months.map((item, index) => [item.key, index]));

  const values = new Map();
  for (const transaction of transactions) {
    if (transaction.type !== type) continue;
    const index = monthIndex.get(transaction.date.slice(0, 7));
    if (index === undefined) continue;
    if (!values.has(transaction.categoryId)) values.set(transaction.categoryId, new Array(count).fill(0));
    values.get(transaction.categoryId)[index] += Number(transaction.amount) || 0;
  }

  const rows = [...values.entries()]
    .map(([categoryId, monthValues]) => {
      const category = categories.find((item) => item.id === categoryId);
      const total = monthValues.reduce((sum, value) => sum + value, 0);
      return {
        id: categoryId,
        name: category?.name ?? "Necategorizat",
        color: category?.color ?? "#94a3b8",
        values: monthValues.map(roundMoney),
        total: roundMoney(total),
        average: roundMoney(total / count),
      };
    })
    .filter((row) => row.total > 0)
    .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name, "ro"));

  const totals = months.map((_, index) => roundMoney(rows.reduce((sum, row) => sum + row.values[index], 0)));
  const grandTotal = roundMoney(totals.reduce((sum, value) => sum + value, 0));

  return { months, rows, totals, grandTotal };
}
