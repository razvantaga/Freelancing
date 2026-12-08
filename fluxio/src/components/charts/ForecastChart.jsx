"use client";

import { Suspense } from "react";
import { Area, CartesianGrid, ComposedChart, Line, Tooltip, XAxis, YAxis } from "recharts";
import Amount from "@/components/ui/Amount";
import { usePrivacy } from "@/components/providers/PrivacyProvider";

const compactFormatter = new Intl.NumberFormat("ro-RO", { notation: "compact", maximumFractionDigits: 1 });

function ForecastTooltip({ active, payload, label, currency, actualLabel, forecastLabel }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  const hasActual = point.actual !== undefined && point.actual !== null;
  const hasForecast = point.forecast !== undefined && point.forecast !== null && !hasActual;

  return (
    <div className="min-w-48 rounded-lg border border-border bg-surface px-3 py-2 text-sm shadow-card">
      <p className="mb-1.5 font-medium text-foreground">{label}</p>
      {hasActual && (
        <p className="flex justify-between gap-4 text-muted">
          {actualLabel} <Amount value={point.actual} currency={currency} className="text-foreground" />
        </p>
      )}
      {hasForecast && (
        <>
          <p className="flex justify-between gap-4 text-muted">
            {forecastLabel} <Amount value={point.forecast} currency={currency} className="text-foreground" />
          </p>
          {point.low !== undefined && (
            <p className="flex justify-between gap-4 text-xs text-muted">
              Interval <span><Amount value={point.low} currency={currency} /> – <Amount value={point.high} currency={currency} /></span>
            </p>
          )}
        </>
      )}
    </div>
  );
}

/**
 * Historical values followed by a forecast with an uncertainty band.
 * `data` items: { key, label, actual?, forecast?, low?, high? }. The last historical
 * point should also carry forecast/low/high so the two lines connect.
 */
export default function ForecastChart({
  data,
  currency = "RON",
  actualLabel = "Real",
  forecastLabel = "Prognoză",
  bandLabel = "Interval de încredere",
  referenceValue,
}) {
  const { isPrivate } = usePrivacy();
  const items = Array.isArray(data) ? data : [];

  if (items.length === 0) {
    return <p className="py-16 text-center text-sm text-muted">Nu există date pentru prognoză.</p>;
  }

  const chartData = items.map((item) => ({
    ...item,
    band: item.low !== undefined && item.high !== undefined ? [item.low, item.high] : undefined,
    reference: referenceValue,
  }));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-4 rounded bg-foreground" /> {actualLabel}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-4 rounded border-t-2 border-dashed border-primary" /> {forecastLabel}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-4 rounded-sm bg-primary/20" /> {bandLabel}
        </span>
        {referenceValue !== undefined && (
          <span className="flex items-center gap-2">
            <span className="h-0.5 w-4 rounded border-t-2 border-dashed border-expense" /> Prag
          </span>
        )}
      </div>

      <div className="h-72 w-full">
        <Suspense fallback={<div className="h-full w-full animate-pulse rounded-lg bg-surface-muted" />}>
          <ComposedChart responsive width="100%" height="100%" data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }} />
            <YAxis
              width={52}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted)", fontSize: 12 }}
              tickFormatter={(value) => (isPrivate ? "•••" : compactFormatter.format(value))}
            />
            <Tooltip content={<ForecastTooltip currency={currency} actualLabel={actualLabel} forecastLabel={forecastLabel} />} />
            <Area dataKey="band" stroke="none" fill="var(--primary)" fillOpacity={0.15} isAnimationActive={false} />
            {referenceValue !== undefined && (
              <Line dataKey="reference" stroke="var(--expense)" strokeDasharray="4 4" dot={false} activeDot={false} />
            )}
            <Line dataKey="actual" stroke="var(--foreground)" strokeWidth={2} dot={{ r: 2.5 }} connectNulls={false} />
            <Line dataKey="forecast" stroke="var(--primary)" strokeWidth={2} strokeDasharray="6 4" dot={{ r: 2.5 }} />
          </ComposedChart>
        </Suspense>
      </div>
    </div>
  );
}
