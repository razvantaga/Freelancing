"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import ScatterTrendChart from "@/components/charts/ScatterTrendChart";
import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import MethodNote from "@/components/ui/MethodNote";
import Select from "@/components/ui/Select";
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { useMonth } from "@/components/providers/MonthProvider";
import categories from "@/lib/data/categories.json";
import transactions from "@/lib/data/transactions.json";
import { formatMonthLabel, toMonthKey } from "@/lib/finance";
import { detectAnomalies } from "@/lib/insights/anomalies";

const WINDOW_MONTHS = 12;

const categoriesById = new Map(categories.map((category) => [category.id, category]));
const numberFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 1 });
const dateFormatter = new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "short", year: "numeric" });

const typeLabels = {
  amount: "Sumă neobișnuită",
  duplicate: "Posibil duplicat",
  priceChange: "Preț schimbat",
};

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return dateFormatter.format(new Date(year, month - 1, day));
}

function toTimestamp(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

function CategoryLabel({ id }) {
  const category = categoriesById.get(id);
  return (
    <span className="flex items-center gap-2.5">
      <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: category?.color }} />
      {category?.name ?? id}
    </span>
  );
}

// Short explanation of why an item was flagged, shown under the amount.
function Deviation({ item }) {
  if (item.type === "amount") {
    return <Badge tone={item.severity === "high" ? "expense" : "warning"}>scor {numberFormatter.format(item.score)}</Badge>;
  }
  if (item.type === "priceChange") {
    return (
      <Badge tone={item.severity === "high" ? "expense" : "warning"}>
        {item.change > 0 ? "+" : ""}
        {numberFormatter.format(item.change)}%
      </Badge>
    );
  }
  return <Badge tone={item.severity === "high" ? "expense" : "warning"}>{item.severity === "high" ? "aceeași zi" : "în 3 zile"}</Badge>;
}

function AnomaliesSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Se încarcă">
      <div className="h-16 animate-pulse rounded-xl bg-surface" />
      <div className="h-80 animate-pulse rounded-xl border border-border bg-surface" />
      <div className="h-96 animate-pulse rounded-xl border border-border bg-surface" />
    </div>
  );
}

export default function AnomaliesView() {
  const { selected } = useMonth();
  const [scatterCategoryId, setScatterCategoryId] = useState("shopping");
  // Template only: dismissed findings are kept in memory and come back on reload.
  const [dismissed, setDismissed] = useState(() => new Set());
  const actionRefs = useRef(new Map());
  const restoreRef = useRef(null);
  // Where focus goes after a row is dismissed, so keyboard users keep their place.
  const pendingFocusRef = useRef(null);

  useEffect(() => {
    const pending = pendingFocusRef.current;
    if (!pending) return;
    pendingFocusRef.current = null;
    const element = (pending.id && actionRefs.current.get(pending.id)) || restoreRef.current;
    element?.focus();
  }, [dismissed]);

  const result = useMemo(() => {
    if (!selected) return null;
    const lastDay = new Date(selected.year, selected.month + 1, 0).getDate();
    const untilKey = `${toMonthKey(selected.year, selected.month)}-${String(lastDay).padStart(2, "0")}`;
    return detectAnomalies(transactions, categories, { untilKey, windowMonths: WINDOW_MONTHS });
  }, [selected]);

  if (!result) {
    return <AnomaliesSkeleton />;
  }

  const visibleItems = result.items.filter((item) => !dismissed.has(item.id));
  const analyzedStats = result.categoryStats.filter((stats) => !stats.skipped);
  const skippedStats = result.categoryStats.filter((stats) => stats.skipped);
  const [fromYear, fromMonth] = result.windowFrom.split("-").map(Number);
  const periodLabel = `${formatMonthLabel(fromYear, fromMonth - 1)} – ${formatMonthLabel(selected.year, selected.month)}`;

  const scatterOptions = analyzedStats.map((stats) => ({ value: stats.categoryId, label: categoriesById.get(stats.categoryId)?.name ?? stats.categoryId }));
  const scatterStats = analyzedStats.find((stats) => stats.categoryId === scatterCategoryId) ?? analyzedStats[0];
  const flaggedIds = new Set(result.items.filter((item) => item.type === "amount").map((item) => item.transactionId));
  const scatterPoints = scatterStats
    ? transactions
        .filter(
          (transaction) =>
            transaction.type === "expense" &&
            transaction.categoryId === scatterStats.categoryId &&
            transaction.date >= result.windowFrom &&
            transaction.date <= result.windowTo
        )
        .map((transaction) => ({
          x: toTimestamp(transaction.date),
          y: transaction.amount,
          label: transaction.note,
          highlight: flaggedIds.has(transaction.id),
        }))
    : [];
  const firstX = toTimestamp(result.windowFrom);
  const lastX = toTimestamp(result.windowTo);
  const scatterLines = scatterStats
    ? [
        { from: { x: firstX, y: scatterStats.median }, to: { x: lastX, y: scatterStats.median }, label: "Mediană", tone: "muted" },
        ...(scatterStats.limit === null
          ? []
          : [{ from: { x: firstX, y: scatterStats.limit }, to: { x: lastX, y: scatterStats.limit }, label: "Prag", tone: "expense" }]),
      ]
    : [];

  function dismiss(id) {
    const index = visibleItems.findIndex((item) => item.id === id);
    const nextItem = visibleItems[index + 1] ?? visibleItems[index - 1];
    pendingFocusRef.current = { id: nextItem?.id ?? null };
    setDismissed((current) => new Set(current).add(id));
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/insights" className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground">
          <Icon name="chevronLeft" size={16} /> Decizii
        </Link>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">Detectare anomalii</h2>
        <p className="mt-1 text-sm text-muted">
          {periodLabel}: am analizat {result.transactionsAnalyzed} cheltuieli și am găsit {result.items.length}{" "}
          {result.items.length === 1 ? "situație neobișnuită" : "situații neobișnuite"}: sume mult peste tiparul categoriei, plăți fixe cu preț schimbat
          și posibile duplicate.
        </p>
      </div>

      <Card>
        <CardHeader
          title="Situații neobișnuite"
          description="Cele mai importante primele."
          action={
            dismissed.size > 0 ? (
              <Button ref={restoreRef} variant="ghost" size="sm" onClick={() => setDismissed(new Set())}>
                Arată și ascunsele ({dismissed.size})
              </Button>
            ) : null
          }
        />
        <div className="mt-4">
          <Table>
            <TableHead>
              <tr>
                <TableHeader>Tranzacție</TableHeader>
                <TableHeader className="hidden md:table-cell">Categorie</TableHeader>
                <TableHeader align="right">Sumă</TableHeader>
                <TableHeader align="right" className="hidden sm:table-cell">
                  De obicei
                </TableHeader>
                <TableHeader align="right">Abatere</TableHeader>
                <TableHeader align="right">
                  <span className="sr-only">Acțiuni</span>
                </TableHeader>
              </tr>
            </TableHead>
            <TableBody>
              {visibleItems.length === 0 ? (
                <TableEmpty colSpan={6}>
                  {result.items.length === 0 ? "Nu au fost găsite situații neobișnuite în această perioadă." : "Ai marcat toate situațiile ca normale."}
                </TableEmpty>
              ) : (
                visibleItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <p className="font-medium">{item.note || categoriesById.get(item.categoryId)?.name || "Tranzacție"}</p>
                      <p className="text-xs text-muted">
                        {typeLabels[item.type]} · {formatDate(item.date)}
                      </p>
                    </TableCell>
                    <TableCell className="hidden text-muted md:table-cell">
                      <CategoryLabel id={item.categoryId} />
                    </TableCell>
                    <TableCell align="right" className="whitespace-nowrap font-medium">
                      <Amount value={item.amount} type="expense" />
                    </TableCell>
                    <TableCell align="right" className="hidden whitespace-nowrap text-muted sm:table-cell">
                      {item.type === "amount" ? (
                        <Amount value={item.median} />
                      ) : item.type === "priceChange" ? (
                        <Amount value={item.previousAmount} />
                      ) : (
                        "—"
                      )}
                    </TableCell>
                    <TableCell align="right">
                      <Deviation item={item} />
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        ref={(element) => {
                          actionRefs.current.set(item.id, element);
                          return () => actionRefs.current.delete(item.id);
                        }}
                        variant="ghost"
                        size="sm"
                        onClick={() => dismiss(item.id)} aria-label={`Marchează ca normal: ${item.note || "tranzacție"}`}>
                        E normal
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader
            title="Cheltuieli în timp"
            description="Fiecare punct e o tranzacție. Cele de deasupra pragului sunt marcate ca neobișnuite."
            action={
              scatterOptions.length > 0 ? (
                <Select
                  aria-label="Categorie grafic"
                  options={scatterOptions}
                  value={scatterStats?.categoryId ?? ""}
                  onChange={(event) => setScatterCategoryId(event.target.value)}
                  className="w-40"
                />
              ) : null
            }
          />
          <CardBody>
            <ScatterTrendChart points={scatterPoints} lines={scatterLines} xFormat="date" pointLabel="Tranzacții" highlightLabel="Neobișnuite" />
          </CardBody>
        </Card>

        <Card className="min-w-0">
          <CardHeader title="Tiparul pe categorii" description="Mediana, abaterea tipică și pragul de la care o sumă e neobișnuită." />
          <div className="mt-4">
            <Table>
              <TableHead>
                <tr>
                  <TableHeader>Categorie</TableHeader>
                  <TableHeader align="right">Mediană</TableHeader>
                  <TableHeader align="right">Prag</TableHeader>
                </tr>
              </TableHead>
              <TableBody>
                {analyzedStats.length === 0 ? (
                  <TableEmpty colSpan={3}>Prea puține tranzacții în perioadă.</TableEmpty>
                ) : (
                  analyzedStats.map((stats) => (
                    <TableRow key={stats.categoryId}>
                      <TableCell>
                        <CategoryLabel id={stats.categoryId} />
                        <p className="mt-0.5 text-xs text-muted">{stats.count} tranzacții</p>
                      </TableCell>
                      <TableCell align="right" className="whitespace-nowrap">
                        <Amount value={stats.median} />
                      </TableCell>
                      <TableCell align="right" className="whitespace-nowrap text-muted">
                        {stats.limit === null ? "sumă fixă" : <Amount value={stats.limit} />}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
            {skippedStats.length > 0 && (
              <p className="border-t border-border px-5 py-3 text-xs text-muted">
                Fără analiză (sub 8 tranzacții): {skippedStats.map((stats) => categoriesById.get(stats.categoryId)?.name ?? stats.categoryId).join(", ")}.
              </p>
            )}
          </div>
        </Card>
      </div>

      <MethodNote
        method="Scor z robust pe categorie, plus verificări pe plăți fixe și duplicate"
        description="Pentru fiecare cheltuială, scor = 0,6745 · (sumă − mediana categoriei) / MAD, unde MAD e mediana abaterilor față de mediană. Spre deosebire de medie și deviația standard, mediana și MAD nu sunt trase în sus chiar de sumele neobișnuite. Plățile cu preț constant sunt comparate cu propriul istoric, iar mișcările identice apropiate în timp sunt semnalate ca posibile duplicate."
        details={[
          { label: "Prag", value: `scor ${numberFormatter.format(result.threshold)}` },
          { label: "Severitate mare", value: `scor peste ${numberFormatter.format(result.highThreshold)}` },
          { label: "Perioadă", value: `${WINDOW_MONTHS} luni` },
          { label: "Cheltuieli analizate", value: result.transactionsAnalyzed },
        ]}
        assumptions={[
          "Doar sumele mai mari decât de obicei sunt semnalate; cele mici nu sunt considerate o problemă.",
          "Categoriile cu sub 8 cheltuieli în perioadă nu au destule date pentru un tipar.",
          "Un preț e considerat fix dacă ultimele plăți au variat cu cel mult 2%; o schimbare de 5% sau mai mult e semnalată.",
        ]}
      />
    </div>
  );
}
