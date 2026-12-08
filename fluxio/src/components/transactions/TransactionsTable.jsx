import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/components/ui/Table";

const dateFormatter = new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "short", year: "numeric" });

function formatDate(isoDate) {
  const [year, month, day] = String(isoDate).split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return dateFormatter.format(new Date(year, month - 1, day));
}

export default function TransactionsTable({ transactions, categoriesById, accountsById, onEdit, onDuplicate, onDelete }) {
  return (
    <Table>
      <TableHead>
        <tr>
          <TableHeader className="hidden sm:table-cell">Dată</TableHeader>
          <TableHeader>Descriere</TableHeader>
          <TableHeader className="hidden md:table-cell">Categorie</TableHeader>
          <TableHeader className="hidden lg:table-cell">Cont</TableHeader>
          <TableHeader align="right">Sumă</TableHeader>
          <TableHeader align="right">
            <span className="sr-only">Acțiuni</span>
          </TableHeader>
        </tr>
      </TableHead>
      <TableBody>
        {transactions.length === 0 ? (
          <TableEmpty colSpan={6}>Nicio tranzacție nu corespunde filtrelor.</TableEmpty>
        ) : (
          transactions.map((transaction) => {
            const category = categoriesById.get(transaction.categoryId);
            const account = accountsById.get(transaction.accountId);
            const title = transaction.note || category?.name || "Tranzacție";

            return (
              <TableRow key={transaction.id}>
                <TableCell className="hidden whitespace-nowrap text-muted sm:table-cell">{formatDate(transaction.date)}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: category?.color ?? "#94a3b8" }} />
                    <div className="min-w-0">
                      <p className="truncate font-medium">{title}</p>
                      <p className="text-xs text-muted md:hidden">
                        {category?.name ?? "Necategorizat"}
                        <span className="sm:hidden"> · {formatDate(transaction.date)}</span>
                      </p>
                      {transaction.tags?.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {transaction.tags.map((tag) => (
                            <Badge key={tag} tone="primary">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden text-muted md:table-cell">{category?.name ?? "Necategorizat"}</TableCell>
                <TableCell className="hidden text-muted lg:table-cell">{account?.name ?? "—"}</TableCell>
                <TableCell align="right" className="whitespace-nowrap font-medium">
                  <Amount value={transaction.amount} currency={account?.currency ?? "RON"} type={transaction.type} signed />
                </TableCell>
                <TableCell align="right" className="whitespace-nowrap">
                  <div className="flex justify-end gap-0.5">
                    <Button variant="ghost" size="iconSm" aria-label={`Editează: ${title}`} title="Editează" onClick={() => onEdit(transaction)}>
                      <Icon name="edit" size={16} />
                    </Button>
                    <Button variant="ghost" size="iconSm" aria-label={`Duplică: ${title}`} title="Duplică cu data de azi" onClick={() => onDuplicate(transaction)}>
                      <Icon name="copy" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="iconSm"
                      aria-label={`Șterge: ${title}`}
                      title="Șterge"
                      onClick={() => onDelete(transaction)}
                    >
                      <Icon name="trash" size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })
        )}
      </TableBody>
    </Table>
  );
}
