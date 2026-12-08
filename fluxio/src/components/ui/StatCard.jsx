import Amount from "./Amount";
import Badge from "./Badge";
import { Card } from "./Card";
import Icon from "./Icon";

const iconTones = {
  primary: "bg-primary-soft text-primary",
  income: "bg-income-soft text-income",
  expense: "bg-expense-soft text-expense",
  warning: "bg-warning-soft text-warning",
};

const percentFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 1 });

function ChangeBadge({ change, invert, label }) {
  if (change === null || change === undefined || !Number.isFinite(change)) {
    return <span className="text-xs text-muted">Fără date pentru comparație</span>;
  }

  const rounded = Math.round(change * 10) / 10;
  const isUp = rounded > 0;
  const isNeutral = rounded === 0;
  // For expenses a rise is bad, so the colour logic can be inverted.
  const isGood = invert ? !isUp : isUp;
  const tone = isNeutral ? "neutral" : isGood ? "income" : "expense";

  return (
    <span className="flex items-center gap-2 text-xs text-muted">
      <Badge tone={tone}>
        {isNeutral ? "" : isUp ? "▲ " : "▼ "}
        {percentFormatter.format(Math.abs(rounded))}%
      </Badge>
      {label}
    </span>
  );
}

/**
 * KPI card. `format` is "currency" (value rendered through <Amount>) or "percent".
 * `change` is a percentage versus the previous period; `invertChange` marks metrics
 * where an increase is negative (e.g. expenses). `minPercent` caps how low a percent
 * value is printed: anything below it is shown as "< minPercent%".
 */
export default function StatCard({
  title,
  value,
  format = "currency",
  currency = "RON",
  icon,
  tone = "primary",
  change,
  changeLabel = "față de luna trecută",
  invertChange = false,
  hint,
  minPercent,
}) {
  const hasValue = value !== null && value !== undefined && Number.isFinite(Number(value));
  const isBelowMin = hasValue && minPercent !== undefined && value < minPercent;

  return (
    <Card className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted">{title}</p>
        {icon && (
          <span className={`flex size-9 items-center justify-center rounded-lg ${iconTones[tone] ?? iconTones.primary}`}>
            <Icon name={icon} size={18} />
          </span>
        )}
      </div>

      <p className="text-2xl font-semibold tracking-tight text-foreground">
        {format === "percent" ? (
          <span className="tabular-nums">
            {!hasValue ? "—" : isBelowMin ? `< ${percentFormatter.format(minPercent)}%` : `${percentFormatter.format(value)}%`}
          </span>
        ) : (
          <Amount value={value} currency={currency} />
        )}
      </p>

      {change !== undefined ? (
        <ChangeBadge change={change} invert={invertChange} label={changeLabel} />
      ) : (
        hint && <p className="text-xs text-muted">{hint}</p>
      )}
    </Card>
  );
}
