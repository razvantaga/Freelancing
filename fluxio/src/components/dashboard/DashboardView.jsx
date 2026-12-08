"use client";

import { useMemo } from "react";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import StatCard from "@/components/ui/StatCard";
import CategoryDonutChart from "@/components/charts/CategoryDonutChart";
import IncomeExpenseChart from "@/components/charts/IncomeExpenseChart";
import RecentTransactions from "./RecentTransactions";
import { useMonth } from "@/components/providers/MonthProvider";
import accounts from "@/lib/data/accounts.json";
import categories from "@/lib/data/categories.json";
import transactions from "@/lib/data/transactions.json";
import {
  filterByMonth,
  filterByMonthToDay,
  getBalanceAtMonthEnd,
  getCategoryBreakdown,
  getMonthlySeries,
  getPercentChange,
  getTotals,
  shiftMonth,
} from "@/lib/finance";

function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Se încarcă">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-36 animate-pulse rounded-xl border border-border bg-surface" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="h-96 animate-pulse rounded-xl border border-border bg-surface lg:col-span-2" />
        <div className="h-96 animate-pulse rounded-xl border border-border bg-surface" />
      </div>
      <div className="h-80 animate-pulse rounded-xl border border-border bg-surface" />
    </div>
  );
}

export default function DashboardView() {
  const { today, selected, isCurrentMonth } = useMonth();

  const summary = useMemo(() => {
    if (!selected) return null;

    // The current month is still in progress, so it is compared with the same days of the previous month.
    const partialDay = isCurrentMonth && today ? today.day : null;
    const previous = shiftMonth(selected.year, selected.month, -1);
    const monthTransactions = filterByMonth(transactions, selected.year, selected.month);
    const totals = getTotals(monthTransactions);
    const previousTotals = getTotals(
      partialDay
        ? filterByMonthToDay(transactions, previous.year, previous.month, partialDay)
        : filterByMonth(transactions, previous.year, previous.month)
    );
    const balance = getBalanceAtMonthEnd(transactions, accounts, selected.year, selected.month);
    const previousBalance = getBalanceAtMonthEnd(transactions, accounts, previous.year, previous.month);

    return {
      partialDay,
      monthTransactions,
      totals,
      balance,
      changes: {
        balance: getPercentChange(balance, previousBalance),
        income: getPercentChange(totals.income, previousTotals.income),
        expense: getPercentChange(totals.expense, previousTotals.expense),
      },
      breakdown: getCategoryBreakdown(monthTransactions, categories, "expense"),
      series: getMonthlySeries(transactions, selected.year, selected.month, 12),
    };
  }, [selected, today, isCurrentMonth]);

  if (!summary) {
    return <DashboardSkeleton />;
  }

  const { totals, changes, partialDay } = summary;
  const periodChangeLabel = partialDay ? `față de 1–${partialDay} luna trecută` : "față de luna trecută";

  let savingsHint = "Din veniturile lunii selectate.";
  if (totals.savingsRate === null) savingsHint = "Nu există venituri în luna selectată.";
  else if (partialDay) savingsHint = `Lună în curs: calculată pe zilele 1–${partialDay}.`;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Sold curent (RON)" value={summary.balance} icon="accounts" tone="primary" change={changes.balance} />
        <StatCard
          title="Venituri"
          value={totals.income}
          icon="transactions"
          tone="income"
          change={changes.income}
          changeLabel={periodChangeLabel}
        />
        <StatCard
          title="Cheltuieli"
          value={totals.expense}
          icon="budgets"
          tone="expense"
          change={changes.expense}
          changeLabel={periodChangeLabel}
          invertChange
        />
        <StatCard
          title="Rata de economisire"
          value={totals.savingsRate}
          format="percent"
          minPercent={-100}
          icon="goals"
          tone="warning"
          hint={savingsHint}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Venituri vs. cheltuieli" description="Evoluția lunară până la luna selectată." />
          <CardBody>
            <IncomeExpenseChart series={summary.series} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Cheltuieli pe categorii" description="Distribuția în luna selectată." />
          <CardBody>
            <CategoryDonutChart data={summary.breakdown} totalLabel="Cheltuieli" />
          </CardBody>
        </Card>
      </div>

      <RecentTransactions transactions={summary.monthTransactions} categories={categories} accounts={accounts} />
    </div>
  );
}
