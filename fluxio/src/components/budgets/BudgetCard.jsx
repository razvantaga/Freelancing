import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import ProgressBar from "@/components/ui/ProgressBar";

const statusBadges = {
  ok: { tone: "income", label: "În grafic" },
  warning: { tone: "warning", label: "Atenție" },
  over: { tone: "expense", label: "Depășit" },
};

/** One budget. `progress` is an item from getBudgetProgress; projections exist only while the month is in progress. */
export default function BudgetCard({ progress, category, currency = "RON", onEdit, onDelete }) {
  const name = category?.name ?? "Categorie ștearsă";
  const badge = statusBadges[progress.status] ?? statusBadges.ok;
  const inProgress = progress.projected !== null;

  return (
    <Card className="flex min-w-0 flex-col gap-4 p-5">
      <div className="flex items-start gap-3">
        <span className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ backgroundColor: category?.color ?? "#94a3b8" }} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-foreground">{name}</h3>
          <Badge tone={badge.tone} className="mt-1">
            {badge.label}
          </Badge>
        </div>
        <div className="-mr-2 -mt-1 flex shrink-0 gap-0.5">
          <Button variant="ghost" size="iconSm" aria-label={`Editează bugetul: ${name}`} title="Editează" onClick={() => onEdit(progress.budgetId)}>
            <Icon name="edit" size={16} />
          </Button>
          <Button variant="ghost" size="iconSm" aria-label={`Șterge bugetul: ${name}`} title="Șterge" onClick={() => onDelete(progress.budgetId)}>
            <Icon name="trash" size={16} />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-muted">
          <Amount value={progress.spent} currency={currency} className="text-xl font-semibold text-foreground" /> din{" "}
          <Amount value={progress.limit} currency={currency} />
        </p>
        <ProgressBar
          value={progress.spent}
          max={progress.limit}
          size="lg"
          marker={inProgress ? progress.projectedPercent : undefined}
          label="Folosit"
        />
        {inProgress && <p className="text-xs text-muted">Linia arată unde ajungi la finalul lunii, în ritmul actual.</p>}
      </div>

      <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm">
        <div className="min-w-0">
          <dt className="text-xs text-muted">{progress.remaining >= 0 ? "Rămas" : "Depășit cu"}</dt>
          <dd className="mt-0.5 truncate font-medium">
            <Amount value={Math.abs(progress.remaining)} currency={currency} type={progress.remaining >= 0 ? "neutral" : "expense"} />
          </dd>
        </div>
        {inProgress ? (
          <div className="min-w-0">
            <dt className="text-xs text-muted">Poți cheltui pe zi</dt>
            <dd className="mt-0.5 truncate font-medium">
              <Amount value={progress.safeDailySpend} currency={currency} />
            </dd>
          </div>
        ) : (
          <div className="min-w-0">
            <dt className="text-xs text-muted">Rezultat</dt>
            <dd className={`mt-0.5 truncate font-medium ${progress.status === "over" ? "text-expense" : "text-income"}`}>
              {progress.status === "over" ? "Peste buget" : "În buget"}
            </dd>
          </div>
        )}
        {inProgress && (
          <div className="col-span-2 min-w-0">
            <dt className="text-xs text-muted">Estimare la final de lună</dt>
            <dd className={`mt-0.5 truncate font-medium ${progress.projected > progress.limit ? "text-expense" : "text-foreground"}`}>
              <Amount value={progress.projected} currency={currency} />
            </dd>
          </div>
        )}
      </dl>
    </Card>
  );
}
