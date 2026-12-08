import Amount from "@/components/ui/Amount";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { frequencyOptions } from "./RecurringFormModal";

const dateFormatter = new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "short", year: "numeric" });
const frequencyLabels = Object.fromEntries(frequencyOptions.map((option) => [option.value, option.label]));

function formatDate(isoDate) {
  const [year, month, day] = String(isoDate).split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return dateFormatter.format(new Date(year, month - 1, day));
}

const statusBadges = {
  active: { tone: "income", label: "Activă" },
  paused: { tone: "neutral", label: "În pauză" },
  ended: { tone: "warning", label: "Încheiată" },
};

/** `rows`: rules with `status` ("active" | "paused" | "ended") and `nextDate` (or null). */
export default function RecurringTable({ rows, categoriesById, accountsById, onEdit, onToggleActive, onDelete }) {
  return (
    <Table>
      <TableHead>
        <tr>
          <TableHeader>Descriere</TableHeader>
          <TableHeader className="hidden md:table-cell">Frecvență</TableHeader>
          <TableHeader className="hidden sm:table-cell">Următoarea scadență</TableHeader>
          <TableHeader className="hidden lg:table-cell">Cont</TableHeader>
          <TableHeader align="right">Sumă</TableHeader>
          <TableHeader className="hidden sm:table-cell">Stare</TableHeader>
          <TableHeader align="right">
            <span className="sr-only">Acțiuni</span>
          </TableHeader>
        </tr>
      </TableHead>
      <TableBody>
        {rows.length === 0 ? (
          <TableEmpty colSpan={7}>Nu ai nicio plată sau încasare recurentă.</TableEmpty>
        ) : (
          rows.map((rule) => {
            const category = categoriesById.get(rule.categoryId);
            const account = accountsById.get(rule.accountId);
            const title = rule.note || category?.name || "Recurență";
            const badge = statusBadges[rule.status] ?? statusBadges.active;
            const frequency = frequencyLabels[rule.frequency] ?? "—";
            const nextLabel = rule.nextDate ? formatDate(rule.nextDate) : "—";

            return (
              <TableRow key={rule.id} className={rule.status === "active" ? "" : "opacity-70"}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: category?.color ?? "#94a3b8" }} />
                    <div className="min-w-0">
                      <p className="truncate font-medium">{title}</p>
                      <p className="text-xs text-muted">
                        {category?.name ?? "Necategorizat"}
                        <span className="md:hidden"> · {frequency}</span>
                        <span className="sm:hidden"> · {nextLabel}</span>
                      </p>
                      <Badge tone={badge.tone} className="mt-1 sm:hidden">
                        {badge.label}
                      </Badge>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden text-muted md:table-cell">{frequency}</TableCell>
                <TableCell className="hidden whitespace-nowrap text-muted sm:table-cell">{nextLabel}</TableCell>
                <TableCell className="hidden text-muted lg:table-cell">{account?.name ?? "—"}</TableCell>
                <TableCell align="right" className="whitespace-nowrap font-medium">
                  {rule.variable && (
                    <span className="text-muted" title="Sumă estimată">
                      ≈{" "}
                    </span>
                  )}
                  <Amount value={rule.amount} currency={account?.currency ?? "RON"} type={rule.type} signed />
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge tone={badge.tone}>{badge.label}</Badge>
                </TableCell>
                <TableCell align="right" className="whitespace-nowrap">
                  <div className="flex justify-end gap-0.5">
                    <Button variant="ghost" size="iconSm" aria-label={`Editează: ${title}`} title="Editează" onClick={() => onEdit(rule)}>
                      <Icon name="edit" size={16} />
                    </Button>
                    {rule.status !== "ended" && (
                      <Button
                        variant="ghost"
                        size="iconSm"
                        aria-label={`${rule.active ? "Pune în pauză" : "Reia"}: ${title}`}
                        title={rule.active ? "Pune în pauză" : "Reia"}
                        onClick={() => onToggleActive(rule)}
                      >
                        <Icon name={rule.active ? "pause" : "play"} size={16} />
                      </Button>
                    )}
                    <Button variant="ghost" size="iconSm" aria-label={`Șterge: ${title}`} title="Șterge" onClick={() => onDelete(rule)}>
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
