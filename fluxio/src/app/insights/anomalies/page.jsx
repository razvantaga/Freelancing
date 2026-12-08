import Link from "next/link";
import ScatterTrendChart from "@/components/charts/ScatterTrendChart";
import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import MethodNote from "@/components/ui/MethodNote";
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import categories from "@/lib/data/categories.json";
import insights from "@/lib/data/insights.json";

export const metadata = {
  title: "Detectare anomalii",
};

const categoriesById = new Map(categories.map((category) => [category.id, category]));
const numberFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 2 });
const dateFormatter = new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "short", year: "numeric" });

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return dateFormatter.format(new Date(year, month - 1, day));
}

function CategoryLabel({ id }) {
  const category = categoriesById.get(id);
  return (
    <span className="flex items-center gap-2.5">
      <span className="size-2.5 rounded-full" style={{ backgroundColor: category?.color }} />
      {category?.name ?? id}
    </span>
  );
}

export default function AnomaliesPage() {
  const { anomalies } = insights;
  const scatterCategory = categoriesById.get(anomalies.scatter.categoryId);

  return (
    <div className="space-y-6">
      <div>
        <Link href="/insights" className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground">
          <Icon name="chevronLeft" size={16} /> Decizii
        </Link>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">Detectare anomalii</h2>
        <p className="mt-1 text-sm text-muted">
          Am analizat {anomalies.transactionsAnalyzed} tranzacții și am marcat cele aflate la peste {numberFormatter.format(anomalies.threshold)}{" "}
          deviații standard de media categoriei lor.
        </p>
      </div>

      <Card>
        <CardHeader title="Tranzacții neobișnuite" description="Ordonate după cât de mult se abat de la tiparul categoriei." />
        <div className="mt-4">
          <Table>
            <TableHead>
              <tr>
                <TableHeader>Tranzacție</TableHeader>
                <TableHeader className="hidden md:table-cell">Categorie</TableHeader>
                <TableHeader align="right">Sumă</TableHeader>
                <TableHeader align="right" className="hidden sm:table-cell">Media categoriei</TableHeader>
                <TableHeader align="right">Abatere</TableHeader>
              </tr>
            </TableHead>
            <TableBody>
              {anomalies.items.length === 0 ? (
                <TableEmpty colSpan={5}>Nu au fost găsite tranzacții neobișnuite.</TableEmpty>
              ) : (
                anomalies.items.map((item) => (
                  <TableRow key={item.transactionId}>
                    <TableCell>
                      <p className="font-medium">{item.note}</p>
                      <p className="text-xs text-muted">{formatDate(item.date)}</p>
                    </TableCell>
                    <TableCell className="hidden text-muted md:table-cell">
                      <CategoryLabel id={item.categoryId} />
                    </TableCell>
                    <TableCell align="right" className="font-medium">
                      <Amount value={item.amount} type="expense" />
                    </TableCell>
                    <TableCell align="right" className="hidden text-muted sm:table-cell">
                      <Amount value={item.categoryMean} />
                    </TableCell>
                    <TableCell align="right">
                      <Badge tone={item.severity === "high" ? "expense" : "warning"}>{numberFormatter.format(item.zScore)}σ</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="min-w-0 lg:col-span-2">
          <CardHeader
            title={`Tranzacții ${scatterCategory?.name ?? ""} în timp`}
            description="Fiecare punct e o tranzacție. Punctele de deasupra pragului sunt marcate ca anomalii."
          />
          <CardBody>
            <ScatterTrendChart
              points={anomalies.scatter.points}
              lines={anomalies.scatter.lines}
              xFormat="date"
              pointLabel="Tranzacții"
              highlightLabel="Anomalii"
            />
          </CardBody>
        </Card>

        <Card className="min-w-0">
          <CardHeader title="Tiparul pe categorii" description="Media și deviația standard pentru fiecare categorie." />
          <div className="mt-4">
            <Table>
              <TableHead>
                <tr>
                  <TableHeader>Categorie</TableHeader>
                  <TableHeader align="right">Medie</TableHeader>
                  <TableHeader align="right">σ</TableHeader>
                </tr>
              </TableHead>
              <TableBody>
                {Object.entries(anomalies.categoryStats).map(([categoryId, stats]) => (
                  <TableRow key={categoryId}>
                    <TableCell>
                      <CategoryLabel id={categoryId} />
                    </TableCell>
                    <TableCell align="right">
                      <Amount value={stats.mean} />
                    </TableCell>
                    <TableCell align="right" className="text-muted">
                      <Amount value={stats.std} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>

      <MethodNote
        illustrative={insights.illustrative}
        method="Scor z pe categorie"
        description="Pentru fiecare tranzacție, z = (sumă − media categoriei) / deviația standard a categoriei. Un scor mare înseamnă că suma e neobișnuit de mare comparativ cu ce cheltui de obicei în acea categorie."
        details={[
          { label: "Prag", value: `${numberFormatter.format(anomalies.threshold)}σ` },
          { label: "Tranzacții analizate", value: anomalies.transactionsAnalyzed },
          { label: "Anomalii", value: anomalies.items.length },
          { label: "Severitate mare", value: "peste 4σ" },
        ]}
        assumptions={[
          "Sumele dintr-o categorie sunt aproximativ simetrice în jurul mediei.",
          "Anomaliile mari influențează și ele media; varianta finală poate folosi mediana și IQR, mai puțin sensibile.",
        ]}
      />
    </div>
  );
}
