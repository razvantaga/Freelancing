"use client";

import { useMemo, useState } from "react";
import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import StatCard from "@/components/ui/StatCard";
import { useMonth } from "@/components/providers/MonthProvider";
import BudgetCard from "./BudgetCard";
import BudgetFormModal from "./BudgetFormModal";
import DeleteBudgetModal from "./DeleteBudgetModal";
import initialBudgets from "@/lib/data/budgets.json";
import categories from "@/lib/data/categories.json";
import transactions from "@/lib/data/transactions.json";
import { formatMonthLabel, getBudgetProgress, getCategoryStats } from "@/lib/finance";

const AVERAGE_MONTHS = 6;
const CURRENCY = "RON";
const percentFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 0 });

const categoriesById = new Map(categories.map((category) => [category.id, category]));
const expenseCategories = categories.filter((category) => category.type === "expense");
const statusOrder = { over: 0, warning: 1, ok: 2 };

function BudgetsSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Se încarcă">
      <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="h-32 animate-pulse rounded-xl border border-border bg-surface" />
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="h-64 animate-pulse rounded-xl border border-border bg-surface" />
        ))}
      </div>
    </div>
  );
}

export default function BudgetsView() {
  const { today, selected, isCurrentMonth } = useMonth();
  // Template only: changes live in memory on top of the JSON data and are lost on reload.
  const [budgets, setBudgets] = useState(initialBudgets);
  const [editor, setEditor] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [status, setStatus] = useState("");

  const dayOfMonth = isCurrentMonth && today ? today.day : null;

  const progress = useMemo(() => {
    if (!selected) return [];
    return getBudgetProgress(budgets, transactions, selected.year, selected.month, { dayOfMonth }).sort(
      (a, b) => statusOrder[a.status] - statusOrder[b.status] || (b.percent ?? 0) - (a.percent ?? 0)
    );
  }, [budgets, selected, dayOfMonth]);

  const categoryStats = useMemo(
    () => (selected ? getCategoryStats(transactions, categories, selected.year, selected.month, { type: "expense", months: AVERAGE_MONTHS }) : []),
    [selected]
  );

  if (!selected) {
    return <BudgetsSkeleton />;
  }

  const monthLabel = formatMonthLabel(selected.year, selected.month);
  const budgetsById = new Map(budgets.map((budget) => [budget.id, budget]));
  const budgetedCategoryIds = new Set(budgets.map((budget) => budget.categoryId));
  const averages = Object.fromEntries(categoryStats.map((row) => [row.id, row.average]));
  const unbudgeted = categoryStats.filter((row) => !budgetedCategoryIds.has(row.id));

  const totalLimit = progress.reduce((sum, item) => sum + item.limit, 0);
  const totalSpent = progress.reduce((sum, item) => sum + item.spent, 0);
  const totalRemaining = totalLimit - totalSpent;
  const overCount = progress.filter((item) => item.status === "over").length;
  const warningCount = progress.filter((item) => item.status === "warning").length;

  const deleting = deletingId ? budgetsById.get(deletingId) : null;
  const editingBudget = editor?.mode === "edit" ? budgetsById.get(editor.budgetId) : null;
  const availableCategories = expenseCategories.filter(
    (category) => !budgetedCategoryIds.has(category.id) || category.id === editingBudget?.categoryId
  );

  function handleSubmit(data) {
    const name = categoriesById.get(data.categoryId)?.name ?? "categorie";
    if (editingBudget) {
      setBudgets((current) => current.map((budget) => (budget.id === editingBudget.id ? { ...budget, limit: data.limit } : budget)));
      setStatus(`Bugetul pentru ${name} a fost actualizat.`);
    } else {
      setBudgets((current) => [...current, { id: `local-${crypto.randomUUID()}`, ...data, currency: CURRENCY, period: "monthly" }]);
      setStatus(`Bugetul pentru ${name} a fost adăugat.`);
    }
    setEditor(null);
  }

  function handleDelete() {
    setBudgets((current) => current.filter((budget) => budget.id !== deletingId));
    setStatus(`Bugetul pentru ${categoriesById.get(deleting.categoryId)?.name ?? "categorie"} a fost șters.`);
    setDeletingId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Bugete</h2>
          <p className="mt-1 text-sm text-muted">
            {budgets.length} {budgets.length === 1 ? "buget lunar" : "bugete lunare"} · {monthLabel}
            {dayOfMonth && ` · ziua ${dayOfMonth}`}
          </p>
        </div>
        <Button
          icon="plus"
          disabled={unbudgeted.length === 0}
          title={unbudgeted.length === 0 ? "Toate categoriile de cheltuieli au deja buget" : undefined}
          onClick={() => setEditor({ mode: "create" })}
        >
          Adaugă buget
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Buget total" value={totalLimit} icon="budgets" tone="primary" hint={`Suma limitelor lunare din ${monthLabel.toLowerCase()}`} />
        <StatCard
          title="Cheltuit din buget"
          value={Math.round(totalSpent * 100) / 100}
          icon="budgets"
          tone="expense"
          hint={totalLimit > 0 ? `${percentFormatter.format((totalSpent / totalLimit) * 100)}% din bugetul total` : "Nu ai bugete"}
        />
        <StatCard
          title={totalRemaining >= 0 ? "Rămas" : "Depășit în total"}
          value={Math.round(Math.abs(totalRemaining) * 100) / 100}
          icon="budgets"
          tone={totalRemaining >= 0 ? "income" : "warning"}
          hint={`${overCount} ${overCount === 1 ? "depășit" : "depășite"} · ${warningCount} în atenție`}
        />
      </div>

      <p aria-live="polite" className={status ? "text-sm text-muted" : "sr-only"}>
        {status}
      </p>

      {progress.length === 0 ? (
        <Card className="p-10 text-center">
          <p className="font-medium text-foreground">Nu ai niciun buget.</p>
          <p className="mt-1 text-sm text-muted">Adaugă un buget lunar pentru o categorie de cheltuieli ca să-ți urmărești limita.</p>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {progress.map((item) => (
            <BudgetCard
              key={item.budgetId}
              progress={item}
              category={categoriesById.get(item.categoryId)}
              currency={budgetsById.get(item.budgetId)?.currency ?? CURRENCY}
              onEdit={(budgetId) => setEditor({ mode: "edit", budgetId })}
              onDelete={setDeletingId}
            />
          ))}
        </div>
      )}

      {unbudgeted.length > 0 && (
        <Card>
          <CardHeader title="Cheltuieli fără buget" description={`Categorii fără limită și cât ai cheltuit pe ele în ${monthLabel.toLowerCase()}.`} />
          <ul className="mt-4 divide-y divide-border">
            {unbudgeted.map((row) => (
              <li key={row.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3">
                <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: row.color }} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{row.name}</p>
                  <p className="text-xs text-muted">
                    Media pe {AVERAGE_MONTHS} luni: <Amount value={row.average} />
                  </p>
                </div>
                <Amount value={row.total} type={row.total > 0 ? "expense" : "neutral"} className="text-sm font-medium" />
                <Button variant="secondary" size="sm" onClick={() => setEditor({ mode: "create", categoryId: row.id })}>
                  Setează buget
                </Button>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {editor && (
        <BudgetFormModal
          mode={editor.mode}
          budget={editingBudget}
          defaultCategoryId={editor.categoryId}
          availableCategories={availableCategories}
          averages={averages}
          averageMonths={AVERAGE_MONTHS}
          onSubmit={handleSubmit}
          onClose={() => setEditor(null)}
        />
      )}

      {deleting && (
        <DeleteBudgetModal
          budget={deleting}
          categoryName={categoriesById.get(deleting.categoryId)?.name}
          onConfirm={handleDelete}
          onClose={() => setDeletingId(null)}
        />
      )}
    </div>
  );
}
