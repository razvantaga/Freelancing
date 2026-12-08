import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/components/ui/Table";

const percentFormatter = new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 1 });

function ChangeBadge({ change, type }) {
  if (change === null || !Number.isFinite(change)) return <span className="text-xs text-muted">—</span>;

  const rounded = Math.round(change);
  if (rounded === 0) return <Badge>0%</Badge>;

  // Spending more than usual is bad; earning more than usual is good.
  const isGood = type === "income" ? rounded > 0 : rounded < 0;
  return (
    <Badge tone={isGood ? "income" : "expense"}>
      {rounded > 0 ? "▲" : "▼"} {percentFormatter.format(Math.abs(rounded))}%
    </Badge>
  );
}

/** `rows`: items from getCategoryStats. */
export default function CategoriesTable({ rows, type, months, onEdit, onDelete }) {
  return (
    <Table>
      <TableHead>
        <tr>
          <TableHeader>Categorie</TableHeader>
          <TableHeader align="right">Luna aceasta</TableHeader>
          <TableHeader className="hidden md:table-cell">Pondere</TableHeader>
          <TableHeader align="right" className="hidden lg:table-cell">
            Medie {months} luni
          </TableHeader>
          <TableHeader className="hidden sm:table-cell">Față de medie</TableHeader>
          <TableHeader align="right">
            <span className="sr-only">Acțiuni</span>
          </TableHeader>
        </tr>
      </TableHead>
      <TableBody>
        {rows.length === 0 ? (
          <TableEmpty colSpan={6}>Nu ai nicio categorie de acest tip.</TableEmpty>
        ) : (
          rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: row.color }} />
                  <div className="min-w-0">
                    <p className="truncate font-medium">{row.name}</p>
                    <p className="text-xs text-muted">
                      {row.count} {row.count === 1 ? "tranzacție" : "tranzacții"}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell align="right" className="whitespace-nowrap font-medium">
                <Amount value={row.total} type={row.total > 0 ? type : "neutral"} />
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-surface-muted">
                    <div className="h-full rounded-full" style={{ width: `${Math.min(row.percent, 100)}%`, backgroundColor: row.color }} />
                  </div>
                  <span className="w-12 text-xs tabular-nums text-muted">{percentFormatter.format(row.percent)}%</span>
                </div>
              </TableCell>
              <TableCell align="right" className="hidden whitespace-nowrap text-muted lg:table-cell">
                <Amount value={row.average} />
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <ChangeBadge change={row.changeVsAverage} type={type} />
              </TableCell>
              <TableCell align="right" className="whitespace-nowrap">
                <div className="flex justify-end gap-0.5">
                  <Button variant="ghost" size="iconSm" aria-label={`Editează: ${row.name}`} title="Editează" onClick={() => onEdit(row.id)}>
                    <Icon name="edit" size={16} />
                  </Button>
                  <Button variant="ghost" size="iconSm" aria-label={`Șterge: ${row.name}`} title="Șterge" onClick={() => onDelete(row.id)}>
                    <Icon name="trash" size={16} />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
