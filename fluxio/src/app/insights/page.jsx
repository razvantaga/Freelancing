import Link from "next/link";
import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import ProbabilityMeter from "@/components/ui/ProbabilityMeter";
import categories from "@/lib/data/categories.json";
import goals from "@/lib/data/goals.json";
import insights from "@/lib/data/insights.json";
import { formatMonthLabel } from "@/lib/finance";

export const metadata = {
  title: "Decizii",
};

const categoryName = (id) => categories.find((category) => category.id === id)?.name ?? id;
const goalName = (id) => goals.find((goal) => goal.id === id)?.name ?? id;

function monthLabelFromKey(key) {
  const [year, month] = key.split("-").map(Number);
  return formatMonthLabel(year, month - 1);
}

function ModuleCard({ href, icon, title, question, children }) {
  return (
    <Card className="flex flex-col p-5">
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
          <Icon name={icon} size={18} />
        </span>
        <div className="min-w-0">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <p className="mt-0.5 text-sm text-muted">{question}</p>
        </div>
      </div>
      <div className="mt-5 flex-1">{children}</div>
      <Link
        href={href}
        className="mt-5 inline-flex items-center gap-1 self-start rounded-md text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
      >
        Vezi detalii <Icon name="chevronRight" size={16} />
      </Link>
    </Card>
  );
}

export default function InsightsPage() {
  const { forecast, budgetRisk, anomalies, goalSimulator, affordability, correlations } = insights;
  const topBudget = budgetRisk.items[0];
  const topAnomaly = anomalies.items[0];
  const strongestPair = correlations.pairs[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Decizii financiare</h2>
          <p className="mt-1 max-w-2xl text-sm text-muted">
            Estimări bazate pe istoricul tău: prognoze prin regresie, probabilități prin simulare Monte Carlo și
            analize statistice ale cheltuielilor.
          </p>
        </div>
        {insights.illustrative && <Badge tone="warning">Date ilustrative</Badge>}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <ModuleCard href="/insights/forecast" icon="reports" title="Prognoză lunară" question="Cât voi cheltui și cu ce sold închei luna?">
          <p className="text-xs text-muted">Cheltuieli estimate · {monthLabelFromKey(forecast.referenceMonth)}</p>
          <Amount value={forecast.expense.expected} className="mt-1 block text-2xl font-semibold text-foreground" />
          <p className="mt-1 text-sm text-muted">
            Interval {forecast.confidence}%: <Amount value={forecast.expense.low} /> – <Amount value={forecast.expense.high} />
          </p>
        </ModuleCard>

        <ModuleCard href="/insights/budget-risk" icon="budgets" title="Risc de depășire a bugetului" question="Ce bugete sunt în pericol luna aceasta?">
          <div className="space-y-3">
            {budgetRisk.items.slice(0, 3).map((item) => (
              <ProbabilityMeter key={item.budgetId} label={categoryName(item.categoryId)} value={item.probabilityOver} />
            ))}
          </div>
          {topBudget && (
            <p className="mt-3 text-xs text-muted">
              Ziua {budgetRisk.daysElapsed} din {budgetRisk.daysInMonth} · {budgetRisk.simulations.toLocaleString("ro-RO")} simulări
            </p>
          )}
        </ModuleCard>

        <ModuleCard href="/insights/anomalies" icon="search" title="Detectare anomalii" question="Ce cheltuieli ies din tiparul obișnuit?">
          <p className="text-2xl font-semibold text-foreground">
            {anomalies.items.length} <span className="text-base font-normal text-muted">tranzacții neobișnuite</span>
          </p>
          {topAnomaly && (
            <p className="mt-2 text-sm text-muted">
              Cea mai mare abatere: <span className="font-medium text-foreground">{topAnomaly.note}</span>,{" "}
              <Amount value={topAnomaly.amount} /> ({topAnomaly.zScore.toLocaleString("ro-RO")}σ peste media categoriei)
            </p>
          )}
        </ModuleCard>

        <ModuleCard href="/insights/goals" icon="goals" title="Simulator de obiective" question="Ce șanse am să-mi ating obiectivele la timp?">
          <div className="space-y-3">
            {goalSimulator.goals.map((goal) => (
              <ProbabilityMeter key={goal.goalId} label={goalName(goal.goalId)} value={goal.probabilityByDeadline} higherIsBetter />
            ))}
          </div>
        </ModuleCard>

        <ModuleCard href="/insights/affordability" icon="accounts" title="Pot să-mi permit?" question="Ce impact are o cheltuială mare asupra soldului?">
          <p className="text-sm text-muted">
            {affordability.scenario.name} · <Amount value={affordability.scenario.amount} className="font-medium text-foreground" />
          </p>
          <ProbabilityMeter
            className="mt-3"
            label="Risc ca soldul să scadă sub pragul minim"
            value={affordability.probabilityBelowThreshold.with}
          />
        </ModuleCard>

        <ModuleCard href="/insights/correlations" icon="transactions" title="Factori și corelații" question="Ce influențează cheltuielile mele?">
          {strongestPair && (
            <>
              <p className="text-sm text-muted">Cea mai puternică legătură</p>
              <p className="mt-1 font-medium text-foreground">
                {strongestPair.xLabel} → {strongestPair.yLabel}
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
                r = {strongestPair.r.toLocaleString("ro-RO")}
              </p>
            </>
          )}
          <p className="mt-2 text-xs text-muted">{correlations.months} luni de istoric analizate</p>
        </ModuleCard>
      </div>
    </div>
  );
}
