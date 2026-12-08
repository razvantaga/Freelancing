"use client";

import { useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import Select from "@/components/ui/Select";
import StatCard from "@/components/ui/StatCard";
import CategoryDonutChart from "@/components/charts/CategoryDonutChart";
import IncomeExpenseChart from "@/components/charts/IncomeExpenseChart";
import { useMonth } from "@/components/providers/MonthProvider";
import CategoryMatrixTable from "./CategoryMatrixTable";
import MonthlySummaryTable from "./MonthlySummaryTable";
import categories from "@/lib/data/categories.json";
import transactions from "@/lib/data/transactions.json";
import {
  filterTransactions,
  formatMonthLabel,
  getCategoryBreakdown,
  getCategoryMonthMatrix,
  getMonthlySeries,
  getTotals,
  shiftMonth,
  toMonthKey,
} from "@/lib/finance";

const periodOptions = [
  { value: "last3", label: "Ultimele 3 luni" },
  { value: "last6", label: "Ultimele 6 luni" },
  { value: "last12", label: "Ultimele 12 luni" },
  { value: "year", label: "Anul curent" },
  { value: "previousYear", label: "Anul trecut" },
];

const typeOptions = [
  { value: "expense", label: "Cheltuieli" },
  { value: "income", label: "Venituri" },
];

// Last month of the period and how many months it spans, relative to the month picked in the top bar.
function resolvePeriod(preset, selected) {
  switch (preset) {
    case "last3":
      return { end: selected, count: 3 };
    case "last12":
      return { end: selected, count: 12 };
    case "year":
      return { end: selected, count: selected.month + 1 };
    case "previousYear":
      return { end: { year: selected.year - 1, month: 11 }, count: 12 };
    default:
      return { end: selected, count: 6 };
  }
}

function ReportsSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Se încarcă">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-32 animate-pulse rounded-xl border border-border bg-surface" />
        ))}
      </div>
      <div className="h-96 animate-pulse rounded-xl border border-border bg-surface" />
    </div>
  );
}

export default function ReportsView() {
  const { today, selected } = useMonth();
  const [preset, setPreset] = useState("last6");
  const [matrixType, setMatrixType] = useState("expense");

  const report = useMemo(() => {
    if (!selected) return null;
    const { end, count } = resolvePeriod(preset, selected);
    const start = shiftMonth(end.year, end.month, -(count - 1));
    const lastDay = new Date(end.year, end.month + 1, 0).getDate();
    const rangeTransactions = filterTransactions(transactions, {
      dateFrom: `${toMonthKey(start.year, start.month)}-01`,
      dateTo: `${toMonthKey(end.year, end.month)}-${String(lastDay).padStart(2, "0")}`,
    });

    const months = getMonthlySeries(transactions, end.year, end.month, count).map((item) => {
      const net = item.income - item.expense;
      return { ...item, net: Math.round(net * 100) / 100, savingsRate: item.income > 0 ? (net / item.income) * 100 : null };
    });

    return {
      count,
      label:
        count === 1
          ? formatMonthLabel(end.year, end.month)
          : `${formatMonthLabel(start.year, start.month)} – ${formatMonthLabel(end.year, end.month)}`,
      months,
      totals: getTotals(rangeTransactions),
      breakdown: getCategoryBreakdown(rangeTransactions, categories, "expense"),
      matrix: {
        expense: getCategoryMonthMatrix(transactions, categories, end.year, end.month, count, "expense"),
        income: getCategoryMonthMatrix(transactions, categories, end.year, end.month, count, "income"),
      },
    };
  }, [preset, selected]);

  if (!report || !today) {
    return <ReportsSkeleton />;
  }

  const todayMonthKey = toMonthKey(today.year, today.month);
  const partialKey = report.months.some((item) => item.key === todayMonthKey) ? todayMonthKey : null;
  // A month in progress would pull the average down, so it is left out of the monthly averages.
  const completeMonths = report.months.filter((item) => item.key !== partialKey);
  const averageExpense = completeMonths.length
    ? completeMonths.reduce((sum, item) => sum + item.expense, 0) / completeMonths.length
    : null;
  const partialNote = partialKey ? "Include luna în curs" : `${report.count} ${report.count === 1 ? "lună" : "luni"}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Rapoarte</h2>
          <p className="mt-1 text-sm text-muted">{report.label}</p>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <Select
            aria-label="Perioadă"
            options={periodOptions}
            value={preset}
            onChange={(event) => setPreset(event.target.value)}
            className="w-48"
          />
          <Button variant="secondary" icon="download" disabled title="Disponibil în modulul de import/export">
            Export CSV
          </Button>
          <Button variant="secondary" icon="download" disabled title="Disponibil în modulul de import/export">
            Export PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Venituri" value={report.totals.income} icon="transactions" tone="income" hint={partialNote} />
        <StatCard title="Cheltuieli" value={report.totals.expense} icon="budgets" tone="expense" hint={partialNote} />
        <StatCard
          title="Rata de economisire"
          value={report.totals.savingsRate}
          format="percent"
          minPercent={-100}
          icon="goals"
          tone="primary"
          hint={`Net: ${report.totals.net.toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} RON`}
        />
        <StatCard
          title="Cheltuială medie / lună"
          value={averageExpense === null ? null : Math.round(averageExpense * 100) / 100}
          icon="reports"
          tone="warning"
          hint={
            completeMonths.length
              ? `Din ${completeMonths.length} ${completeMonths.length === 1 ? "lună încheiată" : "luni încheiate"}`
              : "Nicio lună încheiată în perioadă"
          }
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="min-w-0 lg:col-span-2">
          <CardHeader title="Venituri și cheltuieli" description="Pe fiecare lună din perioadă." />
          <CardBody>
            <IncomeExpenseChart series={report.months} showRangeToggle={false} />
          </CardBody>
        </Card>
        <Card className="min-w-0">
          <CardHeader title="Cheltuieli pe categorii" description="Totalul perioadei." />
          <CardBody>
            <CategoryDonutChart data={report.breakdown} totalLabel="Cheltuieli" />
          </CardBody>
        </Card>
      </div>

      <Card className="min-w-0">
        <CardHeader title="Rezumat lunar" description="Venituri, cheltuieli și economii pe fiecare lună." />
        <div className="mt-4">
          <MonthlySummaryTable rows={report.months} totals={report.totals} partialKey={partialKey} />
        </div>
      </Card>

      <Card className="min-w-0">
        <CardHeader
          title="Categorii pe luni"
          description="Celulele colorate sunt cu cel puțin 25% peste sau sub media categoriei."
          action={
            <div role="radiogroup" aria-label="Tip" className="grid grid-cols-2 rounded-lg bg-surface-muted p-1">
              {typeOptions.map((option) => {
                const isSelected = matrixType === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setMatrixType(option.value)}
                    className={`rounded-md px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring ${
                      isSelected ? "bg-surface text-foreground shadow-card" : "text-muted hover:text-foreground"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          }
        />
        <div className="mt-4">
          <CategoryMatrixTable matrix={report.matrix[matrixType]} type={matrixType} />
        </div>
      </Card>
    </div>
  );
}
