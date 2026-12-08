"use client";

import { Pie, PieChart, Tooltip } from "recharts";
import Amount from "@/components/ui/Amount";

const percentFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 1 });

function DonutTooltip({ active, payload, currency }) {
  if (!active || !payload?.length) return null;
  const entry = payload[0].payload;

  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 text-sm shadow-card">
      <p className="flex items-center gap-2 font-medium text-foreground">
        <span className="size-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
        {entry.name}
      </p>
      <p className="mt-1 text-muted">
        <Amount value={entry.value} currency={currency} /> · {percentFormatter.format(entry.percent)}%
      </p>
    </div>
  );
}

/**
 * Donut chart with a legend. `data` items: { id, name, value, color, percent }.
 */
export default function CategoryDonutChart({
  data,
  currency = "RON",
  totalLabel = "Total",
  emptyMessage = "Nu există date pentru perioada selectată.",
}) {
  const items = Array.isArray(data) ? data.filter((item) => item.value > 0) : [];

  if (items.length === 0) {
    return <p className="py-16 text-center text-sm text-muted">{emptyMessage}</p>;
  }

  const total = items.reduce((sum, item) => sum + item.value, 0);
  const chartData = items.map((item) => ({ ...item, fill: item.color }));

  return (
    <div className="flex flex-col gap-6">
      <div className="relative mx-auto aspect-square w-full max-w-56">
        <PieChart responsive width="100%" height="100%">
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius="68%"
            outerRadius="100%"
            paddingAngle={2}
            cornerRadius={4}
            stroke="none"
          />
          <Tooltip content={<DonutTooltip currency={currency} />} />
        </PieChart>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xs text-muted">{totalLabel}</span>
          <Amount value={total} currency={currency} className="text-lg font-semibold text-foreground" />
        </div>
      </div>

      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 text-sm">
            <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="min-w-0 flex-1 truncate text-foreground">{item.name}</span>
            <span className="tabular-nums text-muted">{percentFormatter.format(item.percent)}%</span>
            <Amount value={item.value} currency={currency} className="w-28 text-right font-medium text-foreground" />
          </li>
        ))}
      </ul>
    </div>
  );
}
