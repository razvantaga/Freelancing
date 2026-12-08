import Link from "next/link";
import DistributionChart from "@/components/charts/DistributionChart";
import ForecastChart from "@/components/charts/ForecastChart";
import Amount from "@/components/ui/Amount";
import { Card, CardBody } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import MethodNote from "@/components/ui/MethodNote";
import ProbabilityMeter from "@/components/ui/ProbabilityMeter";
import goals from "@/lib/data/goals.json";
import insights from "@/lib/data/insights.json";

export const metadata = {
  title: "Simulator de obiective",
};

const goalsById = new Map(goals.map((goal) => [goal.id, goal]));
const dateFormatter = new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "long", year: "numeric" });

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return dateFormatter.format(new Date(year, month - 1, day));
}

function Stat({ label, children }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 font-medium text-foreground">{children}</dd>
    </div>
  );
}

export default function GoalsSimulatorPage() {
  const { goalSimulator } = insights;

  return (
    <div className="space-y-6">
      <div>
        <Link href="/insights" className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground">
          <Icon name="chevronLeft" size={16} /> Decizii
        </Link>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">Simulator de obiective</h2>
        <p className="mt-1 text-sm text-muted">
          Cât de probabil este să atingi fiecare obiectiv până la termen, dacă economiile lunare variază ca în trecut.
        </p>
      </div>

      {goalSimulator.goals.map((result) => {
        const goal = goalsById.get(result.goalId);
        if (!goal) return null;
        const progress = Math.min(100, (goal.saved / goal.target) * 100);
        const isUnderfunded = result.requiredMonthly > goal.monthlyContribution;

        return (
          <Card key={result.goalId}>
            <CardBody className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="mt-1.5 size-3 rounded-full" style={{ backgroundColor: goal.color }} />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{goal.name}</h3>
                    <p className="text-sm text-muted">
                      <Amount value={goal.saved} /> din <Amount value={goal.target} /> · termen {formatDate(goal.deadline)}
                    </p>
                  </div>
                </div>
                <ProbabilityMeter
                  className="w-full sm:w-72"
                  label="Șansa de a atinge ținta la termen"
                  value={result.probabilityByDeadline}
                  higherIsBetter
                  size="lg"
                />
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-surface-muted" aria-hidden="true">
                {/* Width is data-driven, so it cannot be a static Tailwind class */}
                <div className="h-full rounded-full" style={{ width: `${progress}%`, backgroundColor: goal.color }} />
              </div>

              <dl className="grid grid-cols-2 gap-4 md:grid-cols-5">
                <Stat label="Data cea mai probabilă">{result.medianCompletion}</Stat>
                <Stat label="Scenariu optimist (P10)">{result.p10Completion}</Stat>
                <Stat label="Scenariu pesimist (P90)">{result.p90Completion}</Stat>
                <Stat label="Contribuție planificată">
                  <Amount value={goal.monthlyContribution} /> / lună
                </Stat>
                <Stat label="Necesar pentru termen">
                  <Amount value={result.requiredMonthly} type={isUnderfunded ? "expense" : "income"} /> / lună
                </Stat>
              </dl>

              <div className="grid gap-6 lg:grid-cols-2">
                <div>
                  <p className="mb-3 text-sm font-medium text-foreground">Evoluția economiilor (interval P10–P90)</p>
                  <ForecastChart
                    data={result.fan}
                    actualLabel="Economisit"
                    forecastLabel="Mediană"
                    bandLabel="P10–P90"
                    referenceValue={goal.target}
                  />
                </div>
                <div>
                  <p className="mb-3 text-sm font-medium text-foreground">Luna în care ținta e atinsă</p>
                  <DistributionChart
                    bins={result.distribution}
                    binType="label"
                    label="La timp"
                    highlightLabel="După termen"
                  />
                </div>
              </div>
            </CardBody>
          </Card>
        );
      })}

      <MethodNote
        illustrative={insights.illustrative}
        method="Simulare Monte Carlo pe contribuțiile lunare"
        description="Contribuția planificată se ajustează în fiecare lună simulată cu un factor extras din istoricul tău: în lunile cu economii mai mici decât media pui mai puțin deoparte, iar în cele bune mai mult. Se numără scenariile în care ținta e atinsă până la termen."
        details={[
          { label: "Simulări", value: goalSimulator.simulations.toLocaleString("ro-RO") },
          { label: "Economie lunară medie", value: <Amount value={goalSimulator.netMean} /> },
          { label: "Deviație standard", value: <Amount value={goalSimulator.netStd} /> },
        ]}
        assumptions={[
          "Contribuția lunară variază proporțional cu economiile tale lunare din trecut.",
          "Banii din obiective nu produc dobândă și nu sunt retrași.",
          "Obiectivele sunt simulate separat, fără să concureze pentru aceiași bani.",
        ]}
      />
    </div>
  );
}
