import Link from "next/link";
import ScatterTrendChart from "@/components/charts/ScatterTrendChart";
import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import MethodNote from "@/components/ui/MethodNote";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import insights from "@/lib/data/insights.json";

export const metadata = {
  title: "Factori și corelații",
};

const numberFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 3 });

function describeStrength(r) {
  const value = Math.abs(r);
  if (value >= 0.7) return "puternică";
  if (value >= 0.4) return "moderată";
  if (value >= 0.2) return "slabă";
  return "neglijabilă";
}

export default function CorrelationsPage() {
  const { correlations } = insights;
  const { featured } = correlations;

  return (
    <div className="space-y-6">
      <div>
        <Link href="/insights" className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground">
          <Icon name="chevronLeft" size={16} /> Decizii
        </Link>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">Factori și corelații</h2>
        <p className="mt-1 text-sm text-muted">
          Ce variabile se mișcă împreună cu cheltuielile tale, calculat pe {correlations.months} luni de istoric.
        </p>
      </div>

      <Card>
        <CardHeader title="Perechi analizate" description="Ordonate după tăria legăturii (|r|)." />
        <div className="mt-4">
          <Table>
            <TableHead>
              <tr>
                <TableHeader>Variabile</TableHeader>
                <TableHeader align="right">r</TableHeader>
                <TableHeader align="right" className="hidden sm:table-cell">R²</TableHeader>
                <TableHeader align="right" className="hidden md:table-cell">p</TableHeader>
                <TableHeader>Legătură</TableHeader>
              </tr>
            </TableHead>
            <TableBody>
              {correlations.pairs.map((pair) => (
                <TableRow key={pair.id}>
                  <TableCell className="font-medium">
                    {pair.xLabel} <span className="text-muted">→</span> {pair.yLabel}
                  </TableCell>
                  <TableCell align="right" className="tabular-nums">
                    {numberFormatter.format(pair.r)}
                  </TableCell>
                  <TableCell align="right" className="hidden tabular-nums text-muted sm:table-cell">
                    {numberFormatter.format(pair.r2)}
                  </TableCell>
                  <TableCell align="right" className="hidden tabular-nums text-muted md:table-cell">
                    {pair.pValue < 0.001 ? "< 0,001" : numberFormatter.format(pair.pValue)}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm text-muted">
                        {describeStrength(pair.r)}, {pair.r >= 0 ? "pozitivă" : "negativă"}
                      </span>
                      <Badge tone={pair.significant ? "income" : "neutral"}>
                        {pair.significant ? "semnificativă" : "nesemnificativă"}
                      </Badge>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Mâncare în timp" description="Cheltuiala lunară pe Mâncare și dreapta de regresie." />
          <CardBody>
            <ScatterTrendChart points={featured.points} lines={featured.lines} xLabel={featured.xLabel} pointLabel="Luni" />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Ce arată regresia" />
          <CardBody className="space-y-4 text-sm">
            <p className="text-muted">
              Cheltuielile pe Mâncare cresc în medie cu{" "}
              <Amount value={featured.slope} className="font-medium text-foreground" /> pe lună (R² ={" "}
              {numberFormatter.format(featured.r2)}).
            </p>
            <p className="text-muted">
              {correlations.multiple.target}: {correlations.multiple.predictors.map((predictor) => (
                <span key={predictor.name}>
                  {predictor.name} <Amount value={predictor.coefficient} className="font-medium text-foreground" /> / lună.{" "}
                </span>
              ))}
            </p>
            <p className="rounded-lg bg-surface-muted p-3 text-muted">{correlations.multiple.note}</p>
          </CardBody>
        </Card>
      </div>

      <MethodNote
        illustrative={insights.illustrative}
        method="Coeficientul de corelație Pearson și regresie liniară"
        description="r măsoară cât de strâns se mișcă împreună două serii lunare, de la −1 la 1. p arată cât de probabil ar fi un r cel puțin atât de mare doar din întâmplare; sub 0,05, legătura e considerată semnificativă."
        details={[
          { label: "Luni analizate", value: correlations.months },
          { label: "Prag semnificație", value: "p < 0,05" },
          { label: "Perechi", value: correlations.pairs.length },
        ]}
        assumptions={[
          "Corelația nu înseamnă cauzalitate: două serii pot crește împreună din alt motiv.",
          "Relația dintre variabile e aproximativ liniară.",
          "p este aproximat cu distribuția normală; cu puține luni, rezultatele sunt orientative.",
        ]}
      />
    </div>
  );
}
