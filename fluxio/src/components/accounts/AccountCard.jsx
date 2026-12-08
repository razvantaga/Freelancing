import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { accountTypeOptions } from "./AccountFormModal";

const typeLabels = Object.fromEntries(accountTypeOptions.map((option) => [option.value, option.label]));

/** One account with its balance and the money that moved in and out during the period. */
export default function AccountCard({ account, balance, flow, balanceLabel, periodLabel, onEdit, onDelete }) {
  const currency = account.currency ?? "RON";

  return (
    <Card className="flex min-w-0 flex-col gap-4 p-5">
      <div className="flex items-start gap-3">
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-lg text-white"
          style={{ backgroundColor: account.color ?? "#64748b" }}
        >
          <Icon name="accounts" size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-foreground">{account.name}</h3>
          <p className="text-xs text-muted">
            {typeLabels[account.type] ?? "Cont"} · {currency}
          </p>
        </div>
        <div className="-mr-2 -mt-1 flex shrink-0 gap-0.5">
          <Button variant="ghost" size="iconSm" aria-label={`Editează: ${account.name}`} title="Editează" onClick={() => onEdit(account)}>
            <Icon name="edit" size={16} />
          </Button>
          <Button variant="ghost" size="iconSm" aria-label={`Șterge: ${account.name}`} title="Șterge" onClick={() => onDelete(account)}>
            <Icon name="trash" size={16} />
          </Button>
        </div>
      </div>

      <div>
        <p className="text-xs text-muted">{balanceLabel}</p>
        <p className="mt-0.5 text-2xl font-semibold tracking-tight text-foreground">
          <Amount value={balance} currency={currency} type={balance < 0 ? "expense" : "neutral"} />
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm">
        <div className="min-w-0">
          <dt className="text-xs text-muted">Intrări · {periodLabel}</dt>
          <dd className="mt-0.5 truncate font-medium">
            <Amount value={flow?.inflow ?? 0} currency={currency} type="income" signed />
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-xs text-muted">Ieșiri · {periodLabel}</dt>
          <dd className="mt-0.5 truncate font-medium">
            <Amount value={flow?.outflow ?? 0} currency={currency} type="expense" signed />
          </dd>
        </div>
      </dl>
    </Card>
  );
}
