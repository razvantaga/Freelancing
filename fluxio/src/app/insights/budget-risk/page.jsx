import Link from "next/link";
import DistributionChart from "@/components/charts/DistributionChart";
import Amount from "@/components/ui/Amount";
import { Card, CardBody } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import MethodNote from "@/components/ui/MethodNote";
import ProbabilityMeter from "@/components/ui/ProbabilityMeter";
import categories from "@/lib/data/categories.json";
import insights from "@/lib/data/insights.json";

export const metadata = {
  title: "Risc de depășire a bugetului",
};

const categoriesById = new Map(categories.map((category) => [category.id, category]));

function Stat({ label, children }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 font-medium text-foreground">{children}</dd>
    </div>
  );
}

export default function BudgetRiskPage() {
  const { budgetRisk } = insights;
  const remainingDays = budgetRisk.daysInMonth - budgetRisk.daysElapsed;

  return (
    <div className="space-y-6">
      <div>
        <Link href="/insights" className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground">
          <Icon name="chevronLeft" size={16} /> Decizii
        </Link>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">Risc de depășire a bugetului</h2>
        <p className="mt-1 text-sm text-muted">
          Ziua {budgetRisk.daysElapsed} din {budgetRisk.daysInMonth}. Pentru cele {remainingDays} zile rămase,{" "}
          {budgetRisk.simulations.toLocaleString("ro-RO")} de scenarii simulate arată cât de probabil este să depășești fiecare buget.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {budgetRisk.items.map((item) => {
          const category = categoriesById.get(item.categoryId);
          const remaining = item.limit - item.spent;

          return (
            <Card key={item.budgetId}>
              <CardBody className="space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="size-3 rounded-full" style={{ backgroundColor: category?.color }} />
                  <h3 className="font-semibold text-foreground">{category?.name ?? item.categoryId}</h3>
                </div>

                <ProbabilityMeter label="Probabilitate de depășire" value={item.probabilityOver} size="lg" />

                <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <Stat label="Cheltuit până acum">
                    <Amount value={item.spent} />
                  </Stat>
                  <Stat label="Buget lunar">
                    <Amount value={item.limit} />
                  </Stat>
                  <Stat label={remaining >= 0 ? "Rămas" : "Depășit cu"}>
                    <Amount value={Math.abs(remaining)} type={remaining >= 0 ? "neutral" : "expense"} />
                  </Stat>
                  <Stat label="Estimare mediană (P50)">
                    <Amount value={item.p50} />
                  </Stat>
                  <Stat label="Scenariu pesimist (P90)">
                    <Amount value={item.p90} />
                  </Stat>
                  <Stat label="Poți cheltui zilnic">
                    <Amount value={item.safeDailySpend} />
                  </Stat>
                </dl>

                <DistributionChart bins={item.distribution} label="Total lunar simulat" highlightLabel="Peste buget" />
              </CardBody>
            </Card>
          );
        })}
      </div>

      {budgetRisk.excluded.length > 0 && (
        <p className="text-sm text-muted">
          Nu sunt simulate cheltuielile fixe ({budgetRisk.excluded.map((id) => categoriesById.get(id)?.name ?? id).join(", ")}): suma lor
          e cunoscută dinainte, deci riscul se calculează direct, fără probabilități.
        </p>
      )}

      <MethodNote
        illustrative={insights.illustrative}
        method="Simulare Monte Carlo (bootstrap pe cheltuielile zilnice)"
        description="Pentru fiecare zi rămasă se extrage aleator o zi din istoric pentru aceeași categorie, inclusiv zilele fără cheltuieli. Totalul lunii e suma cheltuită deja plus zilele simulate; procedura se repetă de mii de ori, iar ponderea scenariilor peste buget dă probabilitatea."
        details={[
          { label: "Simulări", value: budgetRisk.simulations.toLocaleString("ro-RO") },
          { label: "Zile rămase", value: remainingDays },
          { label: "Istoric folosit", value: "23 de luni" },
        ]}
        assumptions={[
          "Zilele rămase seamănă cu zilele din istoric (aceeași distribuție).",
          "Cheltuielile din zile diferite sunt independente între ele.",
          "Nu sunt luate în calcul evenimente planificate (ex. o vacanță).",
        ]}
      />
    </div>
  );
}
