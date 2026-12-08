"use client";

import { useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import StatCard from "@/components/ui/StatCard";
import CategoryDonutChart from "@/components/charts/CategoryDonutChart";
import { useMonth } from "@/components/providers/MonthProvider";
import CategoriesTable from "./CategoriesTable";
import CategoryFormModal, { categoryTypeOptions } from "./CategoryFormModal";
import DeleteCategoryModal from "./DeleteCategoryModal";
import budgets from "@/lib/data/budgets.json";
import initialCategories from "@/lib/data/categories.json";
import recurring from "@/lib/data/recurring.json";
import transactions from "@/lib/data/transactions.json";
import { formatMonthLabel, getCategoryStats, getPercentChange } from "@/lib/finance";

const HISTORY_MONTHS = 6;
const percentFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 1 });

const typeTexts = {
  expense: { plural: "Cheltuieli", lower: "cheltuieli" },
  income: { plural: "Venituri", lower: "venituri" },
};

// How many transactions, budgets and recurring rules use each category.
function countUsage() {
  const usage = {};
  const add = (id, field) => {
    usage[id] = usage[id] ?? { transactions: 0, budgets: 0, recurring: 0 };
    usage[id][field] += 1;
  };
  transactions.forEach((transaction) => add(transaction.categoryId, "transactions"));
  budgets.forEach((budget) => add(budget.categoryId, "budgets"));
  recurring.forEach((rule) => add(rule.categoryId, "recurring"));
  return usage;
}

const usageByCategory = countUsage();

function CategoriesSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Se încarcă">
      <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="h-32 animate-pulse rounded-xl border border-border bg-surface" />
        ))}
      </div>
      <div className="h-96 animate-pulse rounded-xl border border-border bg-surface" />
    </div>
  );
}

export default function CategoriesView() {
  const { selected, isCurrentMonth } = useMonth();
  // Template only: changes live in memory on top of the JSON data and are lost on reload.
  const [categories, setCategories] = useState(initialCategories);
  const [type, setType] = useState("expense");
  const [editor, setEditor] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [status, setStatus] = useState("");

  const stats = useMemo(
    () => (selected ? getCategoryStats(transactions, categories, selected.year, selected.month, { type, months: HISTORY_MONTHS }) : []),
    [categories, selected, type]
  );

  if (!selected) {
    return <CategoriesSkeleton />;
  }

  const texts = typeTexts[type];
  const monthLabel = formatMonthLabel(selected.year, selected.month);
  const total = stats.reduce((sum, row) => sum + row.total, 0);
  const averageTotal = stats.reduce((sum, row) => sum + row.average, 0);
  const top = stats[0]?.total > 0 ? stats[0] : null;
  const categoriesById = new Map(categories.map((category) => [category.id, category]));
  const deleting = deletingId ? categoriesById.get(deletingId) : null;

  function handleSubmit(data) {
    if (editor?.mode === "edit") {
      setCategories((current) => current.map((category) => (category.id === editor.category.id ? { ...category, ...data } : category)));
      setStatus(`Categoria „${data.name}” a fost actualizată.`);
    } else {
      setCategories((current) => [...current, { id: `local-${crypto.randomUUID()}`, ...data }]);
      setStatus(`Categoria „${data.name}” a fost adăugată.`);
    }
    // Show the list the edited category belongs to.
    setType(data.type);
    setEditor(null);
  }

  function handleDelete() {
    setCategories((current) => current.filter((category) => category.id !== deletingId));
    setStatus(`Categoria „${deleting.name}” a fost ștearsă.`);
    setDeletingId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Categorii</h2>
          <p className="mt-1 text-sm text-muted">
            {stats.length} {stats.length === 1 ? "categorie" : "categorii"} de {texts.lower} · {monthLabel}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div role="radiogroup" aria-label="Tip categorie" className="grid grid-cols-2 rounded-lg bg-surface-muted p-1">
            {categoryTypeOptions.map((option) => {
              const isSelected = type === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setType(option.value)}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring ${
                    isSelected ? "bg-surface text-foreground shadow-card" : "text-muted hover:text-foreground"
                  }`}
                >
                  {typeTexts[option.value].plural}
                </button>
              );
            })}
          </div>
          <Button icon="plus" onClick={() => setEditor({ mode: "create" })}>
            Adaugă categorie
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title={`Total ${texts.lower}`}
          value={Math.round(total * 100) / 100}
          icon="categories"
          tone={type === "income" ? "income" : "expense"}
          change={getPercentChange(total, averageTotal)}
          changeLabel={isCurrentMonth ? `față de media pe ${HISTORY_MONTHS} luni (lună în curs)` : `față de media pe ${HISTORY_MONTHS} luni`}
          invertChange={type === "expense"}
        />
        <StatCard
          title="Cea mai mare categorie"
          value={top ? top.total : null}
          icon="categories"
          tone="primary"
          hint={top ? `${top.name} · ${percentFormatter.format(top.percent)}% din total` : `Nicio tranzacție în ${monthLabel.toLowerCase()}`}
        />
        <StatCard
          title={`Medie lunară · ${HISTORY_MONTHS} luni`}
          value={Math.round(averageTotal * 100) / 100}
          icon="categories"
          tone="warning"
          hint={`Media lunilor dinaintea lunii ${monthLabel.toLowerCase()}`}
        />
      </div>

      <p aria-live="polite" className={status ? "text-sm text-muted" : "sr-only"}>
        {status}
      </p>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="min-w-0 lg:col-span-2">
          <CardHeader title={`Categorii de ${texts.lower}`} description="Sortate după totalul din luna selectată." />
          <div className="mt-4">
            <CategoriesTable
              rows={stats}
              type={type}
              months={HISTORY_MONTHS}
              onEdit={(id) => setEditor({ mode: "edit", category: categoriesById.get(id) })}
              onDelete={setDeletingId}
            />
          </div>
        </Card>

        <Card className="min-w-0">
          <CardHeader title="Distribuție" description={monthLabel} />
          <CardBody>
            <CategoryDonutChart
              data={stats.map((row) => ({ id: row.id, name: row.name, value: row.total, color: row.color, percent: row.percent }))}
              totalLabel={texts.plural}
            />
          </CardBody>
        </Card>
      </div>

      {editor && (
        <CategoryFormModal
          mode={editor.mode}
          category={editor.category}
          categories={categories}
          defaultType={type}
          typeLocked={editor.mode === "edit" && (usageByCategory[editor.category.id]?.transactions ?? 0) > 0}
          onSubmit={handleSubmit}
          onClose={() => setEditor(null)}
        />
      )}

      {deleting && (
        <DeleteCategoryModal category={deleting} usage={usageByCategory[deleting.id]} onConfirm={handleDelete} onClose={() => setDeletingId(null)} />
      )}
    </div>
  );
}
