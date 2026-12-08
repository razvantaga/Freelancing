"use client";

import { useMemo, useState } from "react";
import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import StatCard from "@/components/ui/StatCard";
import { useMonth } from "@/components/providers/MonthProvider";
import AccountCard from "./AccountCard";
import AccountFormModal from "./AccountFormModal";
import TransferFormModal from "./TransferFormModal";
import DeleteAccountModal from "./DeleteAccountModal";
import initialAccounts from "@/lib/data/accounts.json";
import initialTransfers from "@/lib/data/transfers.json";
import transactions from "@/lib/data/transactions.json";
import { formatMonthLabel, getAccountBalances, getAccountFlows, toMonthKey } from "@/lib/finance";

const dateFormatter = new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "short" });

function formatDate(isoDate) {
  const [year, month, day] = String(isoDate).split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return dateFormatter.format(new Date(year, month - 1, day));
}

function lastDayOfMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function sortByDateDesc(list) {
  return [...list].sort((a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id)));
}

function AccountsSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Se încarcă">
      <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="h-32 animate-pulse rounded-xl border border-border bg-surface" />
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-56 animate-pulse rounded-xl border border-border bg-surface" />
        ))}
      </div>
    </div>
  );
}

export default function AccountsView() {
  const { today, selected, isCurrentMonth } = useMonth();
  // Template only: changes live in memory on top of the JSON data and are lost on reload.
  const [accounts, setAccounts] = useState(initialAccounts);
  const [transfers, setTransfers] = useState(() => sortByDateDesc(initialTransfers));
  const [editor, setEditor] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [transferOpen, setTransferOpen] = useState(false);
  const [status, setStatus] = useState("");

  const period = useMemo(() => {
    if (!selected) return null;
    const key = toMonthKey(selected.year, selected.month);
    return {
      label: formatMonthLabel(selected.year, selected.month),
      from: `${key}-01`,
      to: `${key}-${String(lastDayOfMonth(selected.year, selected.month)).padStart(2, "0")}`,
    };
  }, [selected]);

  const balances = useMemo(
    () => (period ? getAccountBalances(accounts, transactions, transfers, period.to) : {}),
    [accounts, transfers, period]
  );
  const flows = useMemo(
    () => (period ? getAccountFlows(accounts, transactions, transfers, period.from, period.to) : {}),
    [accounts, transfers, period]
  );

  // How many transactions and transfers reference each account; used to protect accounts with history.
  const usage = useMemo(() => {
    const counts = {};
    const add = (id) => {
      counts[id] = (counts[id] ?? 0) + 1;
    };
    transactions.forEach((transaction) => add(transaction.accountId));
    transfers.forEach((transfer) => {
      add(transfer.fromAccountId);
      add(transfer.toAccountId);
    });
    return counts;
  }, [transfers]);

  if (!period || !today) {
    return <AccountsSkeleton />;
  }

  const todayKey = `${toMonthKey(today.year, today.month)}-${String(today.day).padStart(2, "0")}`;
  const accountsById = new Map(accounts.map((account) => [account.id, account]));
  const balanceLabel = isCurrentMonth ? "Sold curent" : `Sold la sfârșitul lunii ${period.label.toLowerCase()}`;

  const totalsByCurrency = accounts.reduce((totals, account) => {
    const currency = account.currency ?? "RON";
    totals[currency] = (totals[currency] ?? 0) + (balances[account.id] ?? 0);
    return totals;
  }, {});
  const currencies = Object.keys(totalsByCurrency).sort((a, b) => (a === "RON" ? -1 : b === "RON" ? 1 : a.localeCompare(b)));

  const periodTransfers = transfers.filter((transfer) => transfer.date >= period.from && transfer.date <= period.to);

  function handleAccountSubmit(data) {
    if (editor?.mode === "edit") {
      setAccounts((current) => current.map((account) => (account.id === editor.account.id ? { ...account, ...data } : account)));
      setStatus(`Contul „${data.name}” a fost actualizat.`);
    } else {
      setAccounts((current) => [...current, { id: `local-${crypto.randomUUID()}`, ...data }]);
      setStatus(`Contul „${data.name}” a fost adăugat.`);
    }
    setEditor(null);
  }

  function handleTransferSubmit(data) {
    setTransfers((current) => sortByDateDesc([{ id: `local-${crypto.randomUUID()}`, ...data }, ...current]));
    setStatus("Transferul a fost înregistrat.");
    setTransferOpen(false);
  }

  function handleDelete() {
    setAccounts((current) => current.filter((account) => account.id !== deleting.id));
    setStatus(`Contul „${deleting.name}” a fost șters.`);
    setDeleting(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Conturi</h2>
          <p className="mt-1 text-sm text-muted">
            {accounts.length} {accounts.length === 1 ? "cont" : "conturi"} · {balanceLabel.toLowerCase()}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            icon="transactions"
            disabled={accounts.length < 2}
            title={accounts.length < 2 ? "Ai nevoie de cel puțin două conturi" : undefined}
            onClick={() => setTransferOpen(true)}
          >
            Transfer nou
          </Button>
          <Button icon="plus" onClick={() => setEditor({ mode: "create" })}>
            Adaugă cont
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {currencies.map((currency) => (
          <StatCard
            key={currency}
            title={`Total ${currency}`}
            value={Math.round(totalsByCurrency[currency] * 100) / 100}
            currency={currency}
            icon="accounts"
            tone={currency === "RON" ? "primary" : "income"}
            hint={`${accounts.filter((account) => (account.currency ?? "RON") === currency).length} conturi în ${currency}`}
          />
        ))}
        <StatCard
          title={`Transferuri · ${period.label}`}
          value={periodTransfers.filter((transfer) => accountsById.get(transfer.fromAccountId)?.currency === "RON").reduce((sum, transfer) => sum + transfer.amount, 0)}
          icon="transactions"
          tone="warning"
          hint={`${periodTransfers.length} ${periodTransfers.length === 1 ? "transfer" : "transferuri"}, trimise din conturi în RON`}
        />
      </div>

      <p aria-live="polite" className={status ? "text-sm text-muted" : "sr-only"}>
        {status}
      </p>

      {accounts.length === 0 ? (
        <Card className="p-10 text-center">
          <p className="font-medium text-foreground">Nu ai niciun cont.</p>
          <p className="mt-1 text-sm text-muted">Adaugă primul cont ca să poți înregistra tranzacții.</p>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {accounts.map((account) => (
            <AccountCard
              key={account.id}
              account={account}
              balance={balances[account.id] ?? 0}
              flow={flows[account.id]}
              balanceLabel={balanceLabel}
              periodLabel={period.label}
              onEdit={(target) => setEditor({ mode: "edit", account: target })}
              onDelete={setDeleting}
            />
          ))}
        </div>
      )}

      <Card>
        <CardHeader title="Transferuri" description={`Mutări de bani între conturi în ${period.label.toLowerCase()}.`} />
        {periodTransfers.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-muted">Niciun transfer în această lună.</p>
        ) : (
          <ul className="mt-4 divide-y divide-border">
            {periodTransfers.map((transfer) => {
              const from = accountsById.get(transfer.fromAccountId);
              const to = accountsById.get(transfer.toAccountId);
              const crossCurrency = from && to && from.currency !== to.currency;
              return (
                <li key={transfer.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3">
                  <span className="w-14 shrink-0 text-sm text-muted">{formatDate(transfer.date)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-foreground">
                      <span>{from?.name ?? "Cont șters"}</span>
                      <Icon name="chevronRight" size={14} className="text-muted" />
                      <span>{to?.name ?? "Cont șters"}</span>
                    </p>
                    {transfer.note && <p className="truncate text-xs text-muted">{transfer.note}</p>}
                  </div>
                  <p className="whitespace-nowrap text-right text-sm font-medium">
                    <Amount value={transfer.amount} currency={from?.currency ?? "RON"} />
                    {crossCurrency && (
                      <span className="block text-xs font-normal text-muted">
                        = <Amount value={transfer.toAmount} currency={to.currency} />
                      </span>
                    )}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      {editor && (
        <AccountFormModal
          mode={editor.mode}
          account={editor.account}
          accounts={accounts}
          currencyLocked={editor.mode === "edit" && (usage[editor.account.id] ?? 0) > 0}
          onSubmit={handleAccountSubmit}
          onClose={() => setEditor(null)}
        />
      )}

      {transferOpen && (
        <TransferFormModal accounts={accounts} defaultDate={todayKey} onSubmit={handleTransferSubmit} onClose={() => setTransferOpen(false)} />
      )}

      {deleting && (
        <DeleteAccountModal
          account={deleting}
          balance={balances[deleting.id] ?? 0}
          usageCount={usage[deleting.id] ?? 0}
          onConfirm={handleDelete}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
