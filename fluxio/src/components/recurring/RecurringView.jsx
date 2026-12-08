"use client";

import { useMemo, useState } from "react";
import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import StatCard from "@/components/ui/StatCard";
import { useMonth } from "@/components/providers/MonthProvider";
import RecurringTable from "./RecurringTable";
import RecurringFormModal from "./RecurringFormModal";
import DeleteRecurringModal from "./DeleteRecurringModal";
import accounts from "@/lib/data/accounts.json";
import categories from "@/lib/data/categories.json";
import initialRules from "@/lib/data/recurring.json";
import {
  getDaysBetween,
  getMonthlyEquivalent,
  getNextOccurrence,
  getOccurrencesBetween,
  getTotals,
  shiftDateKey,
  toMonthKey,
} from "@/lib/finance";

const UPCOMING_DAYS = 30;
// Monthly totals add up amounts directly, so they only include accounts in this currency.
const SUMMARY_CURRENCY = "RON";

const categoriesById = new Map(categories.map((category) => [category.id, category]));
const accountsById = new Map(accounts.map((account) => [account.id, account]));
const dayFormatter = new Intl.DateTimeFormat("ro-RO", { day: "numeric" });
const monthFormatter = new Intl.DateTimeFormat("ro-RO", { month: "short" });

const statusOrder = { active: 0, ended: 1, paused: 2 };

function formatDaysUntil(days) {
  if (days === 0) return "azi";
  if (days === 1) return "mâine";
  return `în ${days} zile`;
}

function toDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function RecurringSkeleton() {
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

export default function RecurringView() {
  const { today } = useMonth();
  // Template only: changes live in memory on top of the JSON data and are lost on reload.
  const [rules, setRules] = useState(initialRules);
  const [editor, setEditor] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [status, setStatus] = useState("");

  const todayKey = today ? `${toMonthKey(today.year, today.month)}-${String(today.day).padStart(2, "0")}` : "";

  const rows = useMemo(() => {
    if (!todayKey) return [];
    return rules
      .map((rule) => {
        const nextDate = getNextOccurrence(rule, todayKey);
        const ruleStatus = !rule.active ? "paused" : nextDate ? "active" : "ended";
        return { ...rule, status: ruleStatus, nextDate: ruleStatus === "active" ? nextDate : null };
      })
      .sort(
        (a, b) =>
          statusOrder[a.status] - statusOrder[b.status] ||
          (a.nextDate ?? "").localeCompare(b.nextDate ?? "") ||
          a.note.localeCompare(b.note, "ro")
      );
  }, [rules, todayKey]);

  const upcoming = useMemo(() => {
    if (!todayKey) return [];
    const untilKey = shiftDateKey(todayKey, UPCOMING_DAYS);
    return rows
      .filter((rule) => rule.status === "active")
      .flatMap((rule) => getOccurrencesBetween(rule, todayKey, untilKey).map((date) => ({ rule, date })))
      .sort((a, b) => a.date.localeCompare(b.date) || a.rule.note.localeCompare(b.rule.note, "ro"));
  }, [rows, todayKey]);

  if (!todayKey) {
    return <RecurringSkeleton />;
  }

  const activeRows = rows.filter((rule) => rule.status === "active");
  const monthly = getTotals(
    activeRows
      .filter((rule) => accountsById.get(rule.accountId)?.currency === SUMMARY_CURRENCY)
      .map((rule) => ({ type: rule.type, amount: getMonthlyEquivalent(rule) }))
  );

  function handleSubmit(data) {
    if (editor?.mode === "edit") {
      setRules((current) => current.map((rule) => (rule.id === editor.rule.id ? { ...rule, ...data } : rule)));
      setStatus("Recurența a fost actualizată.");
    } else {
      setRules((current) => [...current, { id: `local-${crypto.randomUUID()}`, ...data, active: true }]);
      setStatus("Recurența a fost adăugată.");
    }
    setEditor(null);
  }

  function handleToggleActive(target) {
    setRules((current) => current.map((rule) => (rule.id === target.id ? { ...rule, active: !rule.active } : rule)));
    setStatus(`„${target.note}” ${target.active ? "a fost pusă în pauză" : "a fost reluată"}.`);
  }

  function handleDelete() {
    setRules((current) => current.filter((rule) => rule.id !== deleting.id));
    setStatus("Recurența a fost ștearsă.");
    setDeleting(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Recurente</h2>
          <p className="mt-1 text-sm text-muted">
            {activeRows.length} {activeRows.length === 1 ? "recurență activă" : "recurențe active"} din {rows.length}
          </p>
        </div>
        <Button icon="plus" onClick={() => setEditor({ mode: "create" })}>
          Adaugă recurență
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Venituri recurente / lună" value={monthly.income} icon="recurring" tone="income" hint="Media lunară a regulilor active" />
        <StatCard title="Cheltuieli recurente / lună" value={monthly.expense} icon="recurring" tone="expense" hint="Plățile anuale sunt împărțite la 12" />
        <StatCard
          title="Rămân după recurente"
          value={monthly.net}
          icon="recurring"
          tone={monthly.net >= 0 ? "primary" : "warning"}
          hint={`Doar conturile în ${SUMMARY_CURRENCY}`}
        />
      </div>

      <p aria-live="polite" className={status ? "text-sm text-muted" : "sr-only"}>
        {status}
      </p>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="min-w-0 lg:col-span-2">
          <CardHeader title="Toate recurențele" description="Sortate după următoarea scadență." />
          <div className="mt-4">
            <RecurringTable
              rows={rows}
              categoriesById={categoriesById}
              accountsById={accountsById}
              onEdit={(rule) => setEditor({ mode: "edit", rule })}
              onToggleActive={handleToggleActive}
              onDelete={setDeleting}
            />
          </div>
        </Card>

        <Card className="min-w-0">
          <CardHeader title="Următoarele scadențe" description={`În următoarele ${UPCOMING_DAYS} de zile`} />
          <CardBody>
            {upcoming.length === 0 ? (
              <p className="text-sm text-muted">Nicio scadență în această perioadă.</p>
            ) : (
              <ul className="space-y-3">
                {upcoming.map(({ rule, date }) => {
                  const account = accountsById.get(rule.accountId);
                  const days = getDaysBetween(todayKey, date);
                  return (
                    <li key={`${rule.id}-${date}`} className="flex items-center gap-3">
                      <div className="flex size-11 shrink-0 flex-col items-center justify-center rounded-lg bg-surface-muted leading-none">
                        <span className="text-sm font-semibold text-foreground">{dayFormatter.format(toDate(date))}</span>
                        <span className="mt-0.5 text-[11px] uppercase text-muted">{monthFormatter.format(toDate(date)).replace(".", "")}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">{rule.note}</p>
                        <p className={`text-xs ${days <= 3 ? "text-warning" : "text-muted"}`}>{formatDaysUntil(days)}</p>
                      </div>
                      <p className="whitespace-nowrap text-sm font-medium">
                        {rule.variable && <span className="text-muted">≈ </span>}
                        <Amount value={rule.amount} currency={account?.currency ?? "RON"} type={rule.type} signed />
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardBody>
        </Card>
      </div>

      {editor && (
        <RecurringFormModal
          mode={editor.mode}
          rule={editor.rule}
          categories={categories}
          accounts={accounts}
          defaultDate={todayKey}
          onSubmit={handleSubmit}
          onClose={() => setEditor(null)}
        />
      )}

      {deleting && (
        <DeleteRecurringModal
          rule={deleting}
          categoryName={categoriesById.get(deleting.categoryId)?.name}
          currency={accountsById.get(deleting.accountId)?.currency}
          onConfirm={handleDelete}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
