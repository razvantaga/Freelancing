const percentFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 1 });

const tones = {
  good: { bar: "bg-income", text: "text-income" },
  warning: { bar: "bg-warning", text: "text-warning" },
  bad: { bar: "bg-expense", text: "text-expense" },
};

/**
 * Horizontal meter for a probability (0-100).
 * By default a high value is bad (e.g. risk of overspending); set `higherIsBetter`
 * for values such as the chance of reaching a goal.
 */
export default function ProbabilityMeter({ value, label, higherIsBetter = false, size = "md", className = "" }) {
  const number = Number(value);
  const isValid = Number.isFinite(number);
  const clamped = isValid ? Math.min(100, Math.max(0, number)) : 0;
  const risk = higherIsBetter ? 100 - clamped : clamped;
  const tone = risk >= 66 ? tones.bad : risk >= 33 ? tones.warning : tones.good;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {(label || isValid) && (
        <div className="flex items-baseline justify-between gap-3">
          {label && <span className="text-sm text-muted">{label}</span>}
          <span className={`font-semibold tabular-nums ${size === "lg" ? "text-2xl" : "text-sm"} ${isValid ? tone.text : "text-muted"}`}>
            {isValid ? `${percentFormatter.format(clamped)}%` : "—"}
          </span>
        </div>
      )}
      <div
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={isValid ? clamped : undefined}
        aria-label={label}
        className={`overflow-hidden rounded-full bg-surface-muted ${size === "lg" ? "h-2.5" : "h-1.5"}`}
      >
        {/* Width is data-driven, so it cannot be expressed as a static Tailwind class */}
        <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
