import Link from "next/link";
import DistributionChart from "@/components/charts/DistributionChart";
import ForecastChart from "@/components/charts/ForecastChart";
import Amount from "@/components/ui/Amount";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import MethodNote from "@/components/ui/MethodNote";
import ProbabilityMeter from "@/components/ui/ProbabilityMeter";
import StatCard from "@/components/ui/StatCard";
import insights from "@/lib/data/insights.json";
import { formatMonthLabel } from "@/lib/finance";

export const metadata = {
  title: "Pot să-mi permit?",
};

const numberFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 1 });

export default function AffordabilityPage() {
  const { affordability } = insights;
  const { scenario } = affordability;
  const [year, month] = scenario.month.split("-").map(Number);
  const purchaseMonth = formatMonthLabel(year, month - 1);

  return (
    <div className="space-y-6">
      <div>
        <Link href="/insights" className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground">
          <Icon name="chevronLeft" size={16} /> Decizii
        </Link>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">Pot să-mi permit?</h2>
        <p className="mt-1 text-sm text-muted">
          Ce se întâmplă cu soldul în următoarele {scenario.horizonMonths} luni dacă faci o cheltuială mare.
        </p>
      </div>

      <Card>
        <CardHeader title="Scenariu analizat" description="În versiunea finală, scenariul se completează dintr-un formular." />
        <CardBody>
          <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-xs text-muted">Cheltuială</dt>
                <dd className="mt-0.5 font-medium text-foreground">{scenario.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Sumă</dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  <Amount value={scenario.amount} type="expense" />
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Luna</dt>
                <dd className="mt-0.5 font-medium text-foreground">{purchaseMonth}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Prag minim de sold</dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  <Amount value={scenario.threshold} />
                </dd>
                <dd className="text-xs text-muted">3 luni de cheltuieli</dd>
              </div>
            </dl>
            <div className="space-y-4">
              <ProbabilityMeter label="Risc sub prag, fără cheltuială" value={affordability.probabilityBelowThreshold.without} size="lg" />
              <ProbabilityMeter label="Risc sub prag, cu cheltuială" value={affordability.probabilityBelowThreshold.with} size="lg" />
            </div>
          </div>
        </CardBody>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Sold de pornire" value={affordability.startingBalance} icon="accounts" hint="Conturile în RON, final de noiembrie" />
        <StatCard title="Sold minim median" value={affordability.minBalance.p50} icon="budgets" tone="warning" hint="Cel mai mic sold din perioadă (P50)" />
        <StatCard title="Sold minim pesimist" value={affordability.minBalance.p10} icon="budgets" tone="expense" hint="Doar 10% din scenarii sunt mai rele" />
        <Card className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-muted">Revenire peste prag</p>
            <span className="flex size-9 items-center justify-center rounded-lg bg-income-soft text-income">
              <Icon name="recurring" size={18} />
            </span>
          </div>
          <p className="text-2xl font-semibold tracking-tight text-foreground">
            {affordability.recoveryMonths > 0 ? `${numberFormatter.format(affordability.recoveryMonths)} luni` : "Imediat"}
          </p>
          <p className="text-xs text-muted">Estimare la economia lunară medie</p>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title="Evoluția soldului cu cheltuiala" description="Mediana și intervalul P10–P90 din simulări." />
          <CardBody>
            <ForecastChart
              data={affordability.fan}
              actualLabel="Sold real"
              forecastLabel="Sold median"
              bandLabel="P10–P90"
              referenceValue={scenario.threshold}
            />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Cel mai mic sold din perioadă" description={`Distribuția din ${affordability.simulations.toLocaleString("ro-RO")} de simulări.`} />
          <CardBody>
            <DistributionChart bins={affordability.distribution} label="Peste prag" highlightLabel="Sub prag" />
          </CardBody>
        </Card>
      </div>

      <MethodNote
        illustrative={insights.illustrative}
        method="Simulare Monte Carlo pe fluxul de numerar"
        description={`Pentru fiecare lună din următoarele ${scenario.horizonMonths} se extrage aleator economia netă a unei luni din istoric. În luna achiziției se scade suma cheltuielii. Se compară scenariile cu și fără cheltuială, după probabilitatea ca soldul să scadă sub prag.`}
        details={[
          { label: "Simulări", value: affordability.simulations.toLocaleString("ro-RO") },
          { label: "Orizont", value: `${scenario.horizonMonths} luni` },
          { label: "Diferență de risc", value: `+${numberFormatter.format(affordability.probabilityBelowThreshold.with - affordability.probabilityBelowThreshold.without)} pp` },
        ]}
        assumptions={[
          "Lunile viitoare seamănă cu cele din istoric.",
          "Nu există alte cheltuieli mari neplanificate în afara celor din istoric.",
          "Soldul include doar conturile în RON; contul de economii în EUR nu e folosit.",
        ]}
      />
    </div>
  );
}
