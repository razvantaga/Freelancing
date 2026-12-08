"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import Amount from "@/components/ui/Amount";
import { usePrivacy } from "@/components/providers/PrivacyProvider";

const compactFormatter = new Intl.NumberFormat("ro-RO", { notation: "compact", maximumFractionDigits: 1 });

const ranges = [
  { value: 6, label: "6 luni" },
  { value: 12, label: "12 luni" },
];

function ChartTooltip({ active, payload, label, currency }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  const net = point.income - point.expense;

  return (
    <div className="min-w-44 rounded-lg border border-border bg-surface px-3 py-2 text-sm shadow-card">
      <p className="mb-1.5 font-medium text-foreground">{label}</p>
      <p className="flex justify-between gap-4 text-muted">
        Venituri <Amount value={point.income} currency={currency} type="income" />
      </p>
      <p className="flex justify-between gap-4 text-muted">
        Cheltuieli <Amount value={point.expense} currency={currency} type="expense" />
      </p>
      <p className="mt-1.5 flex justify-between gap-4 border-t border-border pt-1.5 text-muted">
        Net <Amount value={net} currency={currency} className="font-medium text-foreground" />
      </p>
    </div>
  );
}

/**
 * Income vs. expense bars. `series` items: { key, label, income, expense }, oldest first.
 * The user can switch between the last 6 and 12 entries. With `showRangeToggle` off the
 * whole series is shown, for pages that pick the period themselves.
 */
export default function IncomeExpenseChart({ series, currency = "RON", defaultRange = 6, showRangeToggle = true }) {
  const [range, setRange] = useState(defaultRange);
  const { isPrivate } = usePrivacy();

  const items = Array.isArray(series) ? (showRangeToggle ? series.slice(-range) : series) : [];
  const hasData = items.some((item) => item.income > 0 || item.expense > 0);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-sm text-muted">
          <span className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-income" /> Venituri
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-expense" /> Cheltuieli
          </span>
        </div>

        {showRangeToggle && (
        <div role="group" aria-label="Interval" className="flex rounded-lg bg-surface-muted p-0.5">
          {ranges.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setRange(option.value)}
              aria-pressed={range === option.value}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring ${
                range === option.value ? "bg-surface text-foreground shadow-card" : "text-muted hover:text-foreground"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        )}
      </div>

      {hasData ? (
        <div className="h-72 w-full">
          <BarChart responsive width="100%" height="100%" data={items} barGap={4} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }} />
            <YAxis
              width={48}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted)", fontSize: 12 }}
              tickFormatter={(value) => (isPrivate ? "•••" : compactFormatter.format(value))}
            />
            <Tooltip cursor={{ fill: "var(--surface-muted)" }} content={<ChartTooltip currency={currency} />} />
            <Bar dataKey="income" name="Venituri" fill="var(--income)" radius={[4, 4, 0, 0]} maxBarSize={28} />
            <Bar dataKey="expense" name="Cheltuieli" fill="var(--expense)" radius={[4, 4, 0, 0]} maxBarSize={28} />
          </BarChart>
        </div>
      ) : (
        <p className="py-16 text-center text-sm text-muted">Nu există date pentru perioada selectată.</p>
      )}
    </div>
  );
}
