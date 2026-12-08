import Link from "next/link";
import ForecastChart from "@/components/charts/ForecastChart";
import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import MethodNote from "@/components/ui/MethodNote";
import StatCard from "@/components/ui/StatCard";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import categories from "@/lib/data/categories.json";
import insights from "@/lib/data/insights.json";
import { formatMonthLabel } from "@/lib/finance";

export const metadata = {
  title: "Prognoză lunară",
};

const numberFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 2 });
const categoriesById = new Map(categories.map((category) => [category.id, category]));

function describeFit(r2) {
  if (r2 >= 0.6) return "Trendul explică o mare parte din variație, deci prognoza e relativ stabilă.";
  if (r2 >= 0.25) return "Trendul explică o parte din variație; restul vine din fluctuații lunare.";
  return "Trendul explică foarte puțin din variație: cheltuielile sunt aproape constante, iar diferențele de la o lună la alta sunt mai degrabă zgomot. Prognoza se sprijină în principal pe medie.";
}

export default function ForecastPage() {
  const { forecast } = insights;
  const [year, month] = forecast.referenceMonth.split("-").map(Number);
  const monthLabel = formatMonthLabel(year, month - 1);

  return (
    <div className="space-y-6">
      <div>
        <Link href="/insights" className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground">
          <Icon name="chevronLeft" size={16} /> Decizii
        </Link>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">Prognoză lunară</h2>
        <p className="mt-1 text-sm text-muted">Cât vei cheltui în {monthLabel} și cu ce sold vei încheia luna.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title={`Cheltuieli estimate · ${monthLabel}`} value={forecast.expense.expected} icon="budgets" tone="expense" hint={`Interval de încredere ${forecast.confidence}%`} />
        <StatCard title="Venituri estimate" value={forecast.income.expected} icon="transactions" tone="income" hint="Media ultimelor 6 luni" />
        <StatCard title="Sold estimat la final de lună" value={forecast.balance.expectedEnd} icon="accounts" tone="primary" hint="Conturile în RON" />
      </div>

      <Card>
        <CardHeader
          title="Cheltuieli: real vs. prognoză"
          description={
            <>
              Ultimele 12 luni și următoarele 4. În {monthLabel}, cu probabilitate de {forecast.confidence}%, cheltuielile vor fi între{" "}
              <Amount value={forecast.expense.low} /> și <Amount value={forecast.expense.high} />.
            </>
          }
        />
        <CardBody>
          <ForecastChart data={forecast.series} actualLabel="Cheltuieli reale" forecastLabel="Prognoză" />
        </CardBody>
      </Card>

      <Card>
        <CardHeader title="Prognoză pe categorii" description={`Câte o regresie liniară pentru fiecare categorie, pentru ${monthLabel}.`} />
        <div className="mt-4">
          <Table>
            <TableHead>
              <tr>
                <TableHeader>Categorie</TableHeader>
                <TableHeader align="right">Estimare</TableHeader>
                <TableHeader align="right" className="hidden md:table-cell">Interval {forecast.confidence}%</TableHeader>
                <TableHeader align="right">Trend / lună</TableHeader>
                <TableHeader align="right" className="hidden sm:table-cell">R²</TableHeader>
              </tr>
            </TableHead>
            <TableBody>
              {forecast.byCategory.map((item) => {
                const category = categoriesById.get(item.categoryId);
                const trendTone = item.slopePercent > 0.3 ? "expense" : item.slopePercent < -0.3 ? "income" : "neutral";
                return (
                  <TableRow key={item.categoryId}>
                    <TableCell>
                      <span className="flex items-center gap-2.5">
                        <span className="size-2.5 rounded-full" style={{ backgroundColor: category?.color }} />
                        {category?.name ?? item.categoryId}
                      </span>
                    </TableCell>
                    <TableCell align="right" className="font-medium">
                      <Amount value={item.expected} />
                    </TableCell>
                    <TableCell align="right" className="hidden text-muted md:table-cell">
                      <Amount value={item.low} /> – <Amount value={item.high} />
                    </TableCell>
                    <TableCell align="right">
                      <Badge tone={trendTone}>
                        {item.slopePercent > 0 ? "+" : ""}
                        {numberFormatter.format(item.slopePercent)}%
                      </Badge>
                    </TableCell>
                    <TableCell align="right" className="hidden tabular-nums text-muted sm:table-cell">
                      {numberFormatter.format(item.r2)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </Card>

      <MethodNote
        illustrative={insights.illustrative}
        method="Regresie liniară (metoda celor mai mici pătrate)"
        description={`Modelul y = a + b·t se potrivește pe cheltuielile lunare totale. ${describeFit(forecast.model.r2)}`}
        details={[
          { label: "Luni de istoric", value: forecast.dataPoints },
          { label: "Pantă (b)", value: <><Amount value={forecast.model.slopePerMonth} /> / lună</> },
          { label: "R²", value: numberFormatter.format(forecast.model.r2) },
          { label: "Eroare standard", value: <Amount value={forecast.model.standardError} /> },
        ]}
        assumptions={[
          "Tiparul de cheltuieli din trecut continuă și în lunile următoare.",
          "Abaterile față de trend sunt independente de la o lună la alta.",
          "Veniturile sunt estimate ca medie a ultimelor 6 luni.",
        ]}
      />
    </div>
  );
}
