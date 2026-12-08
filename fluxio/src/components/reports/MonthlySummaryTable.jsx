import Amount from "@/components/ui/Amount";
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/components/ui/Table";

const percentFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 1 });

function SavingsRate({ value }) {
  if (value === null || !Number.isFinite(value)) return <span className="text-muted">—</span>;
  return <span className={`tabular-nums ${value < 0 ? "text-expense" : "text-foreground"}`}>{percentFormatter.format(value)}%</span>;
}

/**
 * One row per month plus a total row. `rows`: { key, label, income, expense, net, savingsRate };
 * `totals`: the same fields for the whole period. `partialKey` marks a month still in progress.
 */
export default function MonthlySummaryTable({ rows, totals, partialKey }) {
  return (
    <Table>
      <TableHead>
        <tr>
          <TableHeader>Lună</TableHeader>
          <TableHeader align="right">Venituri</TableHeader>
          <TableHeader align="right">Cheltuieli</TableHeader>
          <TableHeader align="right">Net</TableHeader>
          <TableHeader align="right" className="hidden sm:table-cell">
            Rată economisire
          </TableHeader>
        </tr>
      </TableHead>
      <TableBody>
        {rows.length === 0 ? (
          <TableEmpty colSpan={5}>Nu există date pentru perioada aleasă.</TableEmpty>
        ) : (
          <>
            {rows.map((row) => (
              <TableRow key={row.key}>
                <TableCell className="whitespace-nowrap font-medium">
                  {row.label}
                  {row.key === partialKey && <span className="ml-1.5 text-xs font-normal text-muted">(în curs)</span>}
                </TableCell>
                <TableCell align="right" className="whitespace-nowrap">
                  <Amount value={row.income} type="income" />
                </TableCell>
                <TableCell align="right" className="whitespace-nowrap">
                  <Amount value={row.expense} type="expense" />
                </TableCell>
                <TableCell align="right" className="whitespace-nowrap font-medium">
                  <Amount value={row.net} type={row.net >= 0 ? "income" : "expense"} />
                </TableCell>
                <TableCell align="right" className="hidden sm:table-cell">
                  <SavingsRate value={row.savingsRate} />
                </TableCell>
              </TableRow>
            ))}
            <tr className="border-t-2 border-border bg-surface-muted/50 font-semibold">
              <TableCell>Total</TableCell>
              <TableCell align="right" className="whitespace-nowrap">
                <Amount value={totals.income} type="income" />
              </TableCell>
              <TableCell align="right" className="whitespace-nowrap">
                <Amount value={totals.expense} type="expense" />
              </TableCell>
              <TableCell align="right" className="whitespace-nowrap">
                <Amount value={totals.net} type={totals.net >= 0 ? "income" : "expense"} />
              </TableCell>
              <TableCell align="right" className="hidden sm:table-cell">
                <SavingsRate value={totals.savingsRate} />
              </TableCell>
            </tr>
          </>
        )}
      </TableBody>
    </Table>
  );
}
