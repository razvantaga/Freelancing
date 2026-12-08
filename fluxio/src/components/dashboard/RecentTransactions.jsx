import Link from "next/link";
import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import { Card, CardHeader } from "@/components/ui/Card";
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/components/ui/Table";

const dateFormatter = new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "short" });

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return dateFormatter.format(new Date(year, month - 1, day));
}

export default function RecentTransactions({ transactions, categories, accounts, limit = 8 }) {
  const categoriesById = new Map(categories.map((category) => [category.id, category]));
  const accountsById = new Map(accounts.map((account) => [account.id, account]));
  const rows = transactions.slice(0, limit);

  return (
    <Card>
      <CardHeader
        title="Tranzacții recente"
        description="Ultimele operațiuni din luna selectată."
        action={
          <Link
            href="/transactions"
            className="rounded-md text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
          >
            Vezi toate
          </Link>
        }
      />
      <div className="mt-4">
        <Table>
          <TableHead>
            <tr>
              <TableHeader>Descriere</TableHeader>
              <TableHeader className="hidden sm:table-cell">Categorie</TableHeader>
              <TableHeader className="hidden md:table-cell">Cont</TableHeader>
              <TableHeader className="hidden sm:table-cell">Dată</TableHeader>
              <TableHeader align="right">Sumă</TableHeader>
            </tr>
          </TableHead>
          <TableBody>
            {rows.length === 0 ? (
              <TableEmpty colSpan={5}>Nu există tranzacții în luna selectată.</TableEmpty>
            ) : (
              rows.map((transaction) => {
                const category = categoriesById.get(transaction.categoryId);
                const account = accountsById.get(transaction.accountId);

                return (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <span
                          className="size-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: category?.color ?? "#94a3b8" }}
                        />
                        <div className="min-w-0">
                          <p className="truncate font-medium">{transaction.note || category?.name || "Tranzacție"}</p>
                          <p className="text-xs text-muted sm:hidden">
                            {category?.name ?? "Necategorizat"} · {formatDate(transaction.date)}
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
                    <TableCell className="hidden text-muted sm:table-cell">{category?.name ?? "Necategorizat"}</TableCell>
                    <TableCell className="hidden text-muted md:table-cell">{account?.name ?? "—"}</TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted sm:table-cell">
                      {formatDate(transaction.date)}
                    </TableCell>
                    <TableCell align="right" className="whitespace-nowrap font-medium">
                      <Amount
                        value={transaction.amount}
                        currency={account?.currency ?? "RON"}
                        type={transaction.type}
                        signed
                      />
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
