"use client";

import { useMemo, useState } from "react";
import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useMonth } from "@/components/providers/MonthProvider";
import TransactionFilters from "./TransactionFilters";
import TransactionsTable from "./TransactionsTable";
import TransactionFormModal from "./TransactionFormModal";
import DeleteTransactionModal from "./DeleteTransactionModal";
import accounts from "@/lib/data/accounts.json";
import categories from "@/lib/data/categories.json";
import initialTransactions from "@/lib/data/transactions.json";
import { filterTransactions, formatMonthLabel, getTotals, toMonthKey } from "@/lib/finance";

const PAGE_SIZE = 25;

const emptyFilters = {
  search: "",
  type: "",
  categoryId: "",
  accountId: "",
  dateFrom: "",
  dateTo: "",
  minAmount: "",
  maxAmount: "",
};

const categoriesById = new Map(categories.map((category) => [category.id, category]));
const accountsById = new Map(accounts.map((account) => [account.id, account]));
const countFormatter = new Intl.NumberFormat("ro-RO");

function sortByDateDesc(list) {
  return [...list].sort((a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id)));
}

function lastDayOfMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function TransactionsSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Se încarcă">
      <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="h-24 animate-pulse rounded-xl border border-border bg-surface" />
        ))}
      </div>
      <div className="h-56 animate-pulse rounded-xl border border-border bg-surface" />
      <div className="h-96 animate-pulse rounded-xl border border-border bg-surface" />
    </div>
  );
}

function SummaryItem({ label, children }) {
  return (
    <Card className="p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-xl font-semibold tracking-tight text-foreground">{children}</p>
    </Card>
  );
}

export default function TransactionsView() {
  const { today, selected } = useMonth();
  // Template only: changes live in memory on top of the JSON data and are lost on reload.
  const [items, setItems] = useState(() => sortByDateDesc(initialTransactions));
  const [filters, setFilters] = useState(emptyFilters);
  const [page, setPage] = useState(1);
  const [editor, setEditor] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [status, setStatus] = useState("");

  const todayKey = today ? `${toMonthKey(today.year, today.month)}-${String(today.day).padStart(2, "0")}` : "";

  // Without explicit dates, the list follows the month selected in the top bar.
  const period = useMemo(() => {
    if (!selected) return null;
    const key = toMonthKey(selected.year, selected.month);
    return {
      label: formatMonthLabel(selected.year, selected.month),
      from: `${key}-01`,
      to: `${key}-${String(lastDayOfMonth(selected.year, selected.month)).padStart(2, "0")}`,
    };
  }, [selected]);

  const errors = {};
  const min = filters.minAmount === "" ? null : Number(filters.minAmount);
  const max = filters.maxAmount === "" ? null : Number(filters.maxAmount);
  const invalidAmountRange = min !== null && max !== null && min > max;
  if (invalidAmountRange) errors.amount = "Trebuie să fie cel puțin cât suma minimă.";
  const invalidDateRange = filters.dateFrom && filters.dateTo && filters.dateFrom > filters.dateTo;
  if (invalidDateRange) errors.date = "Trebuie să fie după data de început.";

  const filtered = useMemo(() => {
    if (!period) return [];
    const usesDefaultPeriod = !filters.dateFrom && !filters.dateTo;
    return filterTransactions(items, {
      ...filters,
      dateFrom: usesDefaultPeriod ? period.from : filters.dateFrom,
      dateTo: usesDefaultPeriod ? period.to : invalidDateRange ? "" : filters.dateTo,
      maxAmount: invalidAmountRange ? "" : filters.maxAmount,
    });
  }, [items, filters, period, invalidDateRange, invalidAmountRange]);

  if (!period) {
    return <TransactionsSkeleton />;
  }

  const totals = getTotals(filtered);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const hasActiveFilters = Object.entries(filters).some(([, value]) => value !== "");

  function handleFiltersChange(partial) {
    setFilters((current) => ({ ...current, ...partial }));
    setPage(1);
  }

  function handleSubmit(data) {
    if (editor?.mode === "edit") {
      setItems((current) => sortByDateDesc(current.map((item) => (item.id === editor.transaction.id ? { ...item, ...data } : item))));
      setStatus("Tranzacția a fost actualizată.");
    } else {
      setItems((current) => sortByDateDesc([{ id: `local-${crypto.randomUUID()}`, ...data }, ...current]));
      setStatus("Tranzacția a fost adăugată.");
    }
    setEditor(null);
  }

  function handleDuplicate(transaction) {
    const copy = { ...transaction, id: `local-${crypto.randomUUID()}`, date: todayKey || transaction.date };
    setItems((current) => sortByDateDesc([copy, ...current]));
    setStatus(`„${transaction.note || "Tranzacția"}” a fost duplicată cu data de azi.`);
  }

  function handleDelete() {
    setItems((current) => current.filter((item) => item.id !== deleting.id));
    setStatus("Tranzacția a fost ștearsă.");
    setDeleting(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Tranzacții</h2>
          <p className="mt-1 text-sm text-muted">
            {countFormatter.format(filtered.length)} {filtered.length === 1 ? "tranzacție" : "tranzacții"}
            {!filters.dateFrom && !filters.dateTo ? ` în ${period.label}` : " în intervalul ales"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" icon="download" disabled title="Disponibil într-o versiune viitoare">
            Export CSV
          </Button>
          <Button icon="plus" onClick={() => setEditor({ mode: "create" })}>
            Adaugă tranzacție
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryItem label="Venituri">
          <Amount value={totals.income} type="income" />
        </SummaryItem>
        <SummaryItem label="Cheltuieli">
          <Amount value={totals.expense} type="expense" />
        </SummaryItem>
        <SummaryItem label="Net">
          <Amount value={totals.net} type={totals.net >= 0 ? "income" : "expense"} />
        </SummaryItem>
      </div>

      <TransactionFilters
        filters={filters}
        errors={errors}
        categories={categories}
        accounts={accounts}
        periodLabel={period.label}
        hasActiveFilters={hasActiveFilters}
        onChange={handleFiltersChange}
        onReset={() => handleFiltersChange(emptyFilters)}
      />

      <p aria-live="polite" className={status ? "text-sm text-muted" : "sr-only"}>
        {status}
      </p>

      <Card>
        <TransactionsTable
          transactions={pageItems}
          categoriesById={categoriesById}
          accountsById={accountsById}
          onEdit={(transaction) => setEditor({ mode: "edit", transaction })}
          onDuplicate={handleDuplicate}
          onDelete={setDeleting}
        />

        {filtered.length > PAGE_SIZE && (
          <nav aria-label="Paginare" className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3">
            <p className="text-sm text-muted">
              {countFormatter.format((currentPage - 1) * PAGE_SIZE + 1)}–{countFormatter.format(Math.min(currentPage * PAGE_SIZE, filtered.length))} din{" "}
              {countFormatter.format(filtered.length)}
            </p>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" icon="chevronLeft" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>
                Anterioare
              </Button>
              <span className="text-sm tabular-nums text-muted">
                {currentPage} / {totalPages}
              </span>
              <Button variant="secondary" size="sm" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>
                Următoare
              </Button>
            </div>
          </nav>
        )}
      </Card>

      {editor && (
        <TransactionFormModal
          mode={editor.mode}
          transaction={editor.transaction}
          categories={categories}
          accounts={accounts}
          defaultDate={todayKey}
          onSubmit={handleSubmit}
          onClose={() => setEditor(null)}
        />
      )}

      {deleting && (
        <DeleteTransactionModal
          transaction={deleting}
          categoryName={categoriesById.get(deleting.categoryId)?.name}
          currency={accountsById.get(deleting.accountId)?.currency}
          onConfirm={handleDelete}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
