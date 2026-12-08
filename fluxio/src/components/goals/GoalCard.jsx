import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import ProgressBar from "@/components/ui/ProgressBar";
import { formatMonthLabel } from "@/lib/finance";

const dateFormatter = new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "long", year: "numeric" });

const statusBadges = {
  onTrack: { tone: "income", label: "În grafic" },
  behind: { tone: "warning", label: "În urmă" },
  overdue: { tone: "expense", label: "Termen depășit" },
  completed: { tone: "primary", label: "Atins" },
};

function formatDate(isoDate) {
  const [year, month, day] = String(isoDate).split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return dateFormatter.format(new Date(year, month - 1, day));
}

function Stat({ label, children, className = "" }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 truncate font-medium text-foreground">{children}</dd>
    </div>
  );
}

/** One savings goal. `progress` comes from getGoalProgress. */
export default function GoalCard({ goal, progress, onContribute, onEdit, onDelete }) {
  const currency = goal.currency ?? "RON";
  const badge = statusBadges[progress.status] ?? statusBadges.behind;
  const isActive = progress.status === "onTrack" || progress.status === "behind";

  return (
    <Card className="flex min-w-0 flex-col gap-4 p-5">
      <div className="flex items-start gap-3">
        <span className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ backgroundColor: goal.color ?? "#10b981" }} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-foreground">{goal.name}</h3>
          <p className="text-xs text-muted">Termen: {formatDate(goal.deadline)}</p>
        </div>
        <Badge tone={badge.tone} className="shrink-0">
          {badge.label}
        </Badge>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-muted">
          <Amount value={goal.saved} currency={currency} className="text-xl font-semibold text-foreground" /> din{" "}
          <Amount value={goal.target} currency={currency} />
        </p>
        <ProgressBar value={goal.saved} max={goal.target} higherIsBetter size="lg" label="Progres" />
      </div>

      <dl className="grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm">
        <Stat label="Mai ai de strâns">
          <Amount value={progress.remaining} currency={currency} />
        </Stat>
        <Stat label="Luni rămase">{progress.status === "overdue" ? "—" : progress.monthsLeft}</Stat>
        <Stat label="Contribuția ta / lună">
          <Amount value={goal.monthlyContribution} currency={currency} />
        </Stat>
        <Stat label="Necesar / lună">
          {progress.requiredMonthly === null ? (
            "—"
          ) : (
            <Amount value={progress.requiredMonthly} currency={currency} type={progress.status === "behind" ? "expense" : "neutral"} />
          )}
        </Stat>
        {isActive && (
          <Stat label="Atingi ținta la ritmul actual" className="col-span-2">
            {progress.projectedMonth ? formatMonthLabel(progress.projectedMonth.year, progress.projectedMonth.month) : "Fără contribuție lunară"}
          </Stat>
        )}
      </dl>

      <div className="mt-auto flex items-center gap-2">
        <Button variant="secondary" size="sm" icon="plus" onClick={() => onContribute(goal.id)} className="flex-1">
          Contribuție
        </Button>
        <Button variant="ghost" size="iconSm" aria-label={`Editează: ${goal.name}`} title="Editează" onClick={() => onEdit(goal.id)}>
          <Icon name="edit" size={16} />
        </Button>
        <Button variant="ghost" size="iconSm" aria-label={`Șterge: ${goal.name}`} title="Șterge" onClick={() => onDelete(goal.id)}>
          <Icon name="trash" size={16} />
        </Button>
      </div>
    </Card>
  );
}
