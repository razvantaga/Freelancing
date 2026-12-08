"use client";

import { Suspense } from "react";
import { CartesianGrid, ReferenceLine, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from "recharts";
import Amount from "@/components/ui/Amount";
import { usePrivacy } from "@/components/providers/PrivacyProvider";

const compactFormatter = new Intl.NumberFormat("ro-RO", { notation: "compact", maximumFractionDigits: 1 });
const dateFormatter = new Intl.DateTimeFormat("ro-RO", { month: "short", year: "2-digit", timeZone: "UTC" });
const fullDateFormatter = new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

const lineColors = {
  primary: "var(--primary)",
  expense: "var(--expense)",
  income: "var(--income)",
  muted: "var(--muted)",
};

function formatX(value, xFormat) {
  if (xFormat === "date") return dateFormatter.format(new Date(value));
  return compactFormatter.format(value);
}

function ScatterTooltip({ active, payload, currency, xFormat, xLabel }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;

  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 text-sm shadow-card">
      {point.label && <p className="font-medium text-foreground">{point.label}</p>}
      <p className="mt-1 text-muted">
        {xFormat === "date" ? fullDateFormatter.format(new Date(point.x)) : `${xLabel}: ${compactFormatter.format(point.x)}`}
      </p>
      <p className="text-muted">
        <Amount value={point.y} currency={currency} className="font-medium text-foreground" />
      </p>
    </div>
  );
}

/**
 * Scatter plot with optional straight lines (regression, mean, thresholds).
 * `points`: { x, y, label?, highlight? }. `lines`: { from: {x, y}, to: {x, y}, label, tone }.
 * `xFormat` is "number" or "date" (x as a UTC timestamp in milliseconds). Y values are amounts.
 */
export default function ScatterTrendChart({
  points,
  lines = [],
  currency = "RON",
  xFormat = "number",
  xLabel = "X",
  pointLabel = "Valori",
  highlightLabel = "Valori neobișnuite",
}) {
  const { isPrivate } = usePrivacy();
  const items = Array.isArray(points) ? points : [];

  if (items.length === 0) {
    return <p className="py-16 text-center text-sm text-muted">Nu există date pentru grafic.</p>;
  }

  const normal = items.filter((point) => !point.highlight);
  const highlighted = items.filter((point) => point.highlight);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-primary" /> {pointLabel}
        </span>
        {highlighted.length > 0 && (
          <span className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-expense" /> {highlightLabel}
          </span>
        )}
        {lines.map((line) => (
          <span key={line.label} className="flex items-center gap-2">
            <span
              className={`h-0.5 w-4 border-t-2 border-dashed ${line.tone === "expense" ? "border-expense" : line.tone === "muted" ? "border-muted" : "border-primary"}`}
            />
            {line.label}
          </span>
        ))}
      </div>

      <div className="h-72 w-full">
        <Suspense fallback={<div className="h-full w-full animate-pulse rounded-lg bg-surface-muted" />}>
          <ScatterChart responsive width="100%" height="100%" margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis
              type="number"
              dataKey="x"
              domain={["dataMin", "dataMax"]}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted)", fontSize: 12 }}
              tickFormatter={(value) => formatX(value, xFormat)}
            />
            <YAxis
              type="number"
              dataKey="y"
              width={52}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted)", fontSize: 12 }}
              tickFormatter={(value) => (isPrivate ? "•••" : compactFormatter.format(value))}
            />
            <Tooltip cursor={{ strokeDasharray: "3 3" }} content={<ScatterTooltip currency={currency} xFormat={xFormat} xLabel={xLabel} />} />
            {lines.map((line) => (
              <ReferenceLine
                key={line.label}
                segment={[line.from, line.to]}
                stroke={lineColors[line.tone] ?? lineColors.primary}
                strokeDasharray="6 4"
                strokeWidth={1.5}
                ifOverflow="extendDomain"
              />
            ))}
            <Scatter name={pointLabel} data={normal} fill="var(--primary)" fillOpacity={0.7} />
            {highlighted.length > 0 && <Scatter name={highlightLabel} data={highlighted} fill="var(--expense)" />}
          </ScatterChart>
        </Suspense>
      </div>
    </div>
  );
}
