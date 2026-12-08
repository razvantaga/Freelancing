import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/components/ui/Table";

const dateFormatter = new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "short", year: "numeric" });

function formatDate(isoDate) {
  const [year, month, day] = String(isoDate).split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return dateFormatter.format(new Date(year, month - 1, day));
}

/**
 * Rows from buildImportRows with a checkbox each. Rows with errors cannot be selected.
 * `selected`: Set of row indexes; `rawRows`: the original CSV rows, shown for invalid lines.
 */
export default function ImportPreviewTable({ rows, rawRows, selected, categoriesById, accountsById, onToggle, onToggleAll }) {
  const selectable = rows.filter((row) => row.transaction);
  const allSelected = selectable.length > 0 && selectable.every((row) => selected.has(row.index));

  return (
    <div className="max-h-[32rem] overflow-y-auto">
      <Table>
        <TableHead>
          <tr>
            <TableHeader className="w-10">
              <input
                type="checkbox"
                aria-label="Selectează toate rândurile valide"
                checked={allSelected}
                disabled={selectable.length === 0}
                onChange={(event) => onToggleAll(event.target.checked)}
                className="size-4 accent-primary"
              />
            </TableHeader>
            <TableHeader className="w-12">#</TableHeader>
            <TableHeader>Descriere</TableHeader>
            <TableHeader className="hidden md:table-cell">Categorie</TableHeader>
            <TableHeader className="hidden lg:table-cell">Cont</TableHeader>
            <TableHeader align="right">Sumă</TableHeader>
            <TableHeader className="hidden sm:table-cell">Stare</TableHeader>
          </tr>
        </TableHead>
        <TableBody>
          {rows.length === 0 ? (
            <TableEmpty colSpan={7}>Fișierul nu conține rânduri de date.</TableEmpty>
          ) : (
            rows.map((row) => {
              const { transaction } = row;
              const category = transaction ? categoriesById.get(transaction.categoryId) : null;
              const account = transaction ? accountsById.get(transaction.accountId) : null;
              const badge = !transaction
                ? { tone: "expense", label: "Eroare" }
                : row.duplicate
                  ? { tone: "warning", label: "Posibil duplicat" }
                  : { tone: "income", label: "Valid" };
              // Data rows are numbered from 1, after the header; empty lines are not counted.
              const lineNumber = row.index + 1;

              return (
                <TableRow key={row.index} className={transaction ? "" : "bg-expense-soft/40"}>
                  <TableCell>
                    <input
                      type="checkbox"
                      aria-label={`Importă rândul ${lineNumber}`}
                      checked={selected.has(row.index)}
                      disabled={!transaction}
                      onChange={() => onToggle(row.index)}
                      className="size-4 accent-primary"
                    />
                  </TableCell>
                  <TableCell className="tabular-nums text-muted">{lineNumber}</TableCell>
                  <TableCell>
                    {transaction ? (
                      <div className="min-w-0">
                        <p className="truncate font-medium">{transaction.note || category?.name || "Tranzacție"}</p>
                        <p className="text-xs text-muted">{formatDate(transaction.date)}</p>
                      </div>
                    ) : (
                      <p className="truncate text-xs text-muted">{(rawRows[row.index] ?? []).join(" · ")}</p>
                    )}
                    {[...row.errors, ...row.warnings].map((message) => (
                      <p key={message} className={`mt-0.5 text-xs ${row.errors.includes(message) ? "text-expense" : "text-warning"}`}>
                        {message}
                      </p>
                    ))}
                    <Badge tone={badge.tone} className="mt-1 sm:hidden">
                      {badge.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden text-muted md:table-cell">{category?.name ?? "—"}</TableCell>
                  <TableCell className="hidden text-muted lg:table-cell">{account?.name ?? "—"}</TableCell>
                  <TableCell align="right" className="whitespace-nowrap font-medium">
                    {transaction ? (
                      <Amount value={transaction.amount} currency={account?.currency ?? "RON"} type={transaction.type} signed />
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge tone={badge.tone}>{badge.label}</Badge>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
