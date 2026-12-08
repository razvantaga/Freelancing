"use client";

import { useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import StatCard from "@/components/ui/StatCard";
import { useMonth } from "@/components/providers/MonthProvider";
import GoalCard from "./GoalCard";
import GoalFormModal from "./GoalFormModal";
import ContributionModal from "./ContributionModal";
import DeleteGoalModal from "./DeleteGoalModal";
import initialGoals from "@/lib/data/goals.json";
import { getGoalProgress, toMonthKey } from "@/lib/finance";

const CURRENCY = "RON";
const percentFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 0 });
const statusOrder = { overdue: 0, behind: 1, onTrack: 2, completed: 3 };

function GoalsSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Se încarcă">
      <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="h-32 animate-pulse rounded-xl border border-border bg-surface" />
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="h-80 animate-pulse rounded-xl border border-border bg-surface" />
        ))}
      </div>
    </div>
  );
}

export default function GoalsView() {
  const { today } = useMonth();
  // Template only: changes live in memory on top of the JSON data and are lost on reload.
  const [goals, setGoals] = useState(initialGoals);
  const [editor, setEditor] = useState(null);
  const [contributingId, setContributingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [status, setStatus] = useState("");

  const todayKey = today ? `${toMonthKey(today.year, today.month)}-${String(today.day).padStart(2, "0")}` : "";

  const rows = useMemo(() => {
    if (!todayKey) return [];
    return goals
      .map((goal) => ({ goal, progress: getGoalProgress(goal, todayKey) }))
      .sort((a, b) => statusOrder[a.progress.status] - statusOrder[b.progress.status] || a.goal.deadline.localeCompare(b.goal.deadline));
  }, [goals, todayKey]);

  if (!todayKey) {
    return <GoalsSkeleton />;
  }

  const goalsById = new Map(goals.map((goal) => [goal.id, goal]));
  const totalTarget = goals.reduce((sum, goal) => sum + (Number(goal.target) || 0), 0);
  const totalSaved = goals.reduce((sum, goal) => sum + (Number(goal.saved) || 0), 0);
  const activeRows = rows.filter((row) => row.progress.status !== "completed");
  const completedRows = rows.filter((row) => row.progress.status === "completed");
  const totalContribution = activeRows.reduce((sum, row) => sum + (Number(row.goal.monthlyContribution) || 0), 0);
  const totalRequired = activeRows.reduce((sum, row) => sum + (row.progress.requiredMonthly ?? 0), 0);
  const onTrackCount = activeRows.filter((row) => row.progress.status === "onTrack").length;

  const editingGoal = editor?.mode === "edit" ? goalsById.get(editor.goalId) : null;
  const contributing = contributingId ? goalsById.get(contributingId) : null;
  const deleting = deletingId ? goalsById.get(deletingId) : null;

  function handleSubmit(data) {
    if (editingGoal) {
      setGoals((current) => current.map((goal) => (goal.id === editingGoal.id ? { ...goal, ...data } : goal)));
      setStatus(`Obiectivul „${data.name}” a fost actualizat.`);
    } else {
      setGoals((current) => [...current, { id: `local-${crypto.randomUUID()}`, currency: CURRENCY, ...data }]);
      setStatus(`Obiectivul „${data.name}” a fost adăugat.`);
    }
    setEditor(null);
  }

  function handleContribution(delta) {
    setGoals((current) =>
      current.map((goal) => (goal.id === contributingId ? { ...goal, saved: Math.round((goal.saved + delta) * 100) / 100 } : goal))
    );
    setStatus(`${delta >= 0 ? "Ai adăugat" : "Ai retras"} ${Math.abs(delta).toLocaleString("ro-RO")} ${CURRENCY} ${delta >= 0 ? "la" : "din"} „${contributing.name}”.`);
    setContributingId(null);
  }

  function handleDelete() {
    setGoals((current) => current.filter((goal) => goal.id !== deletingId));
    setStatus(`Obiectivul „${deleting.name}” a fost șters.`);
    setDeletingId(null);
  }

  function renderCards(list) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map(({ goal, progress }) => (
          <GoalCard
            key={goal.id}
            goal={goal}
            progress={progress}
            onContribute={setContributingId}
            onEdit={(goalId) => setEditor({ mode: "edit", goalId })}
            onDelete={setDeletingId}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Obiective</h2>
          <p className="mt-1 text-sm text-muted">
            {activeRows.length} {activeRows.length === 1 ? "obiectiv activ" : "obiective active"}
            {completedRows.length > 0 && ` · ${completedRows.length} ${completedRows.length === 1 ? "atins" : "atinse"}`}
          </p>
        </div>
        <Button icon="plus" onClick={() => setEditor({ mode: "create" })}>
          Adaugă obiectiv
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Strâns în total"
          value={Math.round(totalSaved * 100) / 100}
          icon="goals"
          tone="income"
          hint={totalTarget > 0 ? `${percentFormatter.format((totalSaved / totalTarget) * 100)}% din ținta totală` : "Nu ai obiective"}
        />
        <StatCard
          title="Contribuții lunare"
          value={Math.round(totalContribution * 100) / 100}
          icon="goals"
          tone="primary"
          hint={`Necesar pentru toate termenele: ${Math.round(totalRequired).toLocaleString("ro-RO")} ${CURRENCY} / lună`}
        />
        <StatCard
          title="Ținta totală"
          value={Math.round(totalTarget * 100) / 100}
          icon="goals"
          tone="warning"
          hint={`${onTrackCount} din ${activeRows.length} obiective active sunt în grafic`}
        />
      </div>

      <p aria-live="polite" className={status ? "text-sm text-muted" : "sr-only"}>
        {status}
      </p>

      {goals.length === 0 ? (
        <Card className="p-10 text-center">
          <p className="font-medium text-foreground">Nu ai niciun obiectiv.</p>
          <p className="mt-1 text-sm text-muted">Adaugă un obiectiv de economisire ca să vezi cât trebuie să pui deoparte în fiecare lună.</p>
        </Card>
      ) : (
        <>
          {activeRows.length > 0 && renderCards(activeRows)}
          {completedRows.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-muted">Obiective atinse</h3>
              {renderCards(completedRows)}
            </section>
          )}
        </>
      )}

      {editor && <GoalFormModal mode={editor.mode} goal={editingGoal} todayKey={todayKey} onSubmit={handleSubmit} onClose={() => setEditor(null)} />}

      {contributing && <ContributionModal goal={contributing} onSubmit={handleContribution} onClose={() => setContributingId(null)} />}

      {deleting && <DeleteGoalModal goal={deleting} onConfirm={handleDelete} onClose={() => setDeletingId(null)} />}
    </div>
  );
}
