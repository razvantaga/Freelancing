"use client";

import { useMemo } from "react";
import Amount from "@/components/ui/Amount";
import { useMonth } from "@/components/providers/MonthProvider";
import transactions from "@/lib/data/transactions.json";
import categories from "@/lib/data/categories.json";
import { toMonthKey } from "@/lib/finance";
import { detectAnomalies } from "@/lib/insights/anomalies";

/** Content of the anomalies card on the insights overview, for the month picked in the top bar. */
export default function AnomaliesSummary() {
  const { selected } = useMonth();

  const result = useMemo(() => {
    if (!selected) return null;
    const lastDay = new Date(selected.year, selected.month + 1, 0).getDate();
    return detectAnomalies(transactions, categories, {
      untilKey: `${toMonthKey(selected.year, selected.month)}-${String(lastDay).padStart(2, "0")}`,
    });
  }, [selected]);

  if (!result) {
    return <div className="h-16 animate-pulse rounded-lg bg-surface-muted" aria-busy="true" aria-label="Se încarcă" />;
  }

  const top = result.items.find((item) => item.type === "amount");

  return (
    <>
      <p className="text-2xl font-semibold text-foreground">
        {result.items.length} <span className="text-base font-normal text-muted">situații neobișnuite în ultimele 12 luni</span>
      </p>
      {top && (
        <p className="mt-2 text-sm text-muted">
          Cea mai mare abatere: <span className="font-medium text-foreground">{top.note}</span>, <Amount value={top.amount} /> (de obicei{" "}
          <Amount value={top.median} />)
        </p>
      )}
    </>
  );
}
