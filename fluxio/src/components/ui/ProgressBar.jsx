const percentFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 0 });

const tones = {
  good: { bar: "bg-income", text: "text-income" },
  warning: { bar: "bg-warning", text: "text-warning" },
  bad: { bar: "bg-expense", text: "text-expense" },
};

/**
 * Progress towards a limit or target. `value` and `max` are in the same unit.
 * Spending (default): the bar turns amber from `warningAt` percent and red above 100%.
 * With `higherIsBetter` (e.g. savings goals) it stays green and only low progress is muted.
 * `marker` is an optional percent drawn as a tick, e.g. a projection.
 */
export default function ProgressBar({ value, max = 100, label, warningAt = 80, higherIsBetter = false, marker, size = "md", className = "" }) {
  const number = Number(value);
  const total = Number(max);
  const isValid = Number.isFinite(number) && Number.isFinite(total) && total > 0;
  const percent = isValid ? (number / total) * 100 : 0;
  const width = Math.min(100, Math.max(0, percent));
  const tone = higherIsBetter ? tones.good : percent > 100 ? tones.bad : percent >= warningAt ? tones.warning : tones.good;
  const markerPosition = Number.isFinite(marker) ? Math.min(100, Math.max(0, marker)) : null;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-sm text-muted">{label}</span>
          <span className={`text-sm font-semibold tabular-nums ${isValid ? tone.text : "text-muted"}`}>
            {isValid ? `${percentFormatter.format(percent)}%` : "—"}
          </span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={isValid ? Math.round(width) : undefined}
        aria-valuetext={isValid ? `${percentFormatter.format(percent)}%` : undefined}
        aria-label={label}
        className={`relative overflow-hidden rounded-full bg-surface-muted ${size === "lg" ? "h-2.5" : "h-1.5"}`}
      >
        {/* Width and marker position are data-driven, so they cannot be static Tailwind classes */}
        <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${width}%` }} />
        {markerPosition !== null && (
          <span className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-foreground/60" style={{ left: `${markerPosition}%` }} />
        )}
      </div>
    </div>
  );
}
