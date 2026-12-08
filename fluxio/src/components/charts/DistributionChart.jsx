"use client";

import { Suspense } from "react";
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import Amount from "@/components/ui/Amount";
import { usePrivacy } from "@/components/providers/PrivacyProvider";

const compactFormatter = new Intl.NumberFormat("ro-RO", { notation: "compact", maximumFractionDigits: 1 });
const percentFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 1 });

function DistributionTooltip({ active, payload, currency, binType }) {
  if (!active || !payload?.length) return null;
  const bin = payload[0].payload;

  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 text-sm shadow-card">
      <p className="font-medium text-foreground">
        {binType === "currency" ? (
          <>
            <Amount value={bin.from} currency={currency} /> – <Amount value={bin.to} currency={currency} />
          </>
        ) : (
          bin.label
        )}
      </p>
      <p className="mt-1 text-muted">{percentFormatter.format(bin.share)}% din simulări</p>
    </div>
  );
}

/**
 * Histogram of simulation outcomes. `bins` items: { from?, to?, label?, share, highlight }.
 * `binType` "currency" labels bins by amount range; "label" uses each bin's `label`.
 * Highlighted bins (e.g. over budget) are drawn in the warning colour.
 */
export default function DistributionChart({
  bins,
  currency = "RON",
  binType = "currency",
  label = "Rezultate",
  highlightLabel = "Peste prag",
}) {
  const { isPrivate } = usePrivacy();
  const items = Array.isArray(bins) ? bins : [];

  if (items.length === 0) {
    return <p className="py-16 text-center text-sm text-muted">Nu există rezultate de simulare.</p>;
  }

  const chartData = items.map((bin) => ({
    ...bin,
    tick: binType === "currency" ? (isPrivate ? "•••" : compactFormatter.format((bin.from + bin.to) / 2)) : bin.label,
    base: bin.highlight ? 0 : bin.share,
    highlighted: bin.highlight ? bin.share : 0,
  }));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span className="size-2.5 rounded-sm bg-primary" /> {label}
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2.5 rounded-sm bg-expense" /> {highlightLabel}
        </span>
      </div>
      <div className="h-64 w-full">
        <Suspense fallback={<div className="h-full w-full animate-pulse rounded-lg bg-surface-muted" />}>
          <BarChart responsive width="100%" height="100%" data={chartData} barCategoryGap={2} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="tick" tickLine={false} axisLine={false} interval="preserveStartEnd" tick={{ fill: "var(--muted)", fontSize: 11 }} />
            <YAxis
              width={40}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted)", fontSize: 12 }}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip cursor={{ fill: "var(--surface-muted)" }} content={<DistributionTooltip currency={currency} binType={binType} />} />
            <Bar dataKey="base" stackId="share" fill="var(--primary)" radius={[3, 3, 0, 0]} />
            <Bar dataKey="highlighted" stackId="share" fill="var(--expense)" radius={[3, 3, 0, 0]} />
          </BarChart>
        </Suspense>
      </div>
    </div>
  );
}
