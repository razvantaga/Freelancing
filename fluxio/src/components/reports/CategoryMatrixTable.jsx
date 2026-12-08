import Amount from "@/components/ui/Amount";
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/components/ui/Table";

// A cell is highlighted when it is this far above or below the category's own average.
const DEVIATION = 0.25;

function cellTone(value, average, type) {
  if (!average || value === 0) return "";
  const ratio = value / average;
  if (ratio >= 1 + DEVIATION) return type === "income" ? "bg-income-soft" : "bg-expense-soft";
  if (ratio <= 1 - DEVIATION) return type === "income" ? "bg-expense-soft" : "bg-income-soft";
  return "";
}

/** Categories × months. `matrix` comes from getCategoryMonthMatrix. */
export default function CategoryMatrixTable({ matrix, type }) {
  const { months, rows, totals, grandTotal } = matrix;
  // The first column stays visible while the months scroll horizontally.
  const stickyCell = "sticky left-0 z-10";

  return (
    <Table>
      <TableHead>
        <tr>
          <TableHeader className={`${stickyCell} bg-surface-muted`}>Categorie</TableHeader>
          {months.map((item) => (
            <TableHeader key={item.key} align="right">
              {item.label}
            </TableHeader>
          ))}
          <TableHeader align="right">Total</TableHeader>
          <TableHeader align="right">Medie</TableHeader>
        </tr>
      </TableHead>
      <TableBody>
        {rows.length === 0 ? (
          <TableEmpty colSpan={months.length + 3}>Nu există date pentru perioada aleasă.</TableEmpty>
        ) : (
          <>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell className={`${stickyCell} bg-surface`}>
                  <span className="flex items-center gap-2 whitespace-nowrap font-medium">
                    <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: row.color }} />
                    {row.name}
                  </span>
                </TableCell>
                {row.values.map((value, index) => (
                  <TableCell key={months[index].key} align="right" className={`whitespace-nowrap text-xs ${cellTone(value, row.average, type)}`}>
                    {value === 0 ? <span className="text-muted">—</span> : <Amount value={value} />}
                  </TableCell>
                ))}
                <TableCell align="right" className="whitespace-nowrap font-medium">
                  <Amount value={row.total} />
                </TableCell>
                <TableCell align="right" className="whitespace-nowrap text-muted">
                  <Amount value={row.average} />
                </TableCell>
              </TableRow>
            ))}
            <tr className="border-t-2 border-border bg-surface-muted/50 font-semibold">
              <TableCell className={`${stickyCell} bg-surface-muted`}>Total</TableCell>
              {totals.map((value, index) => (
                <TableCell key={months[index].key} align="right" className="whitespace-nowrap text-xs">
                  <Amount value={value} />
                </TableCell>
              ))}
              <TableCell align="right" className="whitespace-nowrap">
                <Amount value={grandTotal} />
              </TableCell>
              <TableCell align="right" className="whitespace-nowrap">
                <Amount value={Math.round((grandTotal / months.length) * 100) / 100} />
              </TableCell>
            </tr>
          </>
        )}
      </TableBody>
    </Table>
  );
}
