import Card from "../common/Card";
import CardHeader from "../common/CardHeader";
import SummaryCard from "../common/SummaryCard";
import Legend from "../common/Legend";
import ProgressList from "../common/ProgressList";
import StackedBar from "../common/StackedBar";
import PageHeader from "../common/PageHeader";
import Button from "../UI/Button";
import { incomeLegend, paidThisWeek } from "../../utils/externalData";
import BarChart from "../UI/BarChart";
import paymentsData from "../../lib/payments.json";
import invoicesData from "../../lib/invoices.json";
import clientsData from "../../lib/clients.json";
import { getIncomeReceived, getIncomeByClient, getOutstandingBalance } from "../../utils/calculation";
import { daysBetween, formatCurrency } from "../../utils/helpers";
import { reportYear, missingLimits, today } from "../../utils/sharedConstants";
import { useState } from "react";

const chartFirstMonth = 4;
const chartMonthAfterLast = 10;

export default function Dashboard() {
    const [seeAllMissing, setSeeAllMissing] = useState(false);
    const incomeReceived = getIncomeReceived(invoicesData, paymentsData, reportYear).slice(
        chartFirstMonth,
        chartMonthAfterLast,
    );

    const incomeByClient = getIncomeByClient(clientsData, paymentsData, reportYear);

    const outstanding = getOutstandingBalance(invoicesData, paymentsData, today);
    const received = paymentsData.filter((payment) => payment.status === "received").reduce((total, payment) => total + payment.amount, 0);

    const clientsById = Object.fromEntries(clientsData.map((client) => [client.id, client]));
    const chasedInvoiceNumbers = new Set();
    const invoicesToChase = invoicesData
        .flatMap((invoice) => {
            if (
                chasedInvoiceNumbers.has(invoice.number) ||
                ["draft", "cancelled", "paid"].includes(invoice.status)
            ) {
                return [];
            }

            const daysLate = daysBetween(invoice.dueDate, today);
            const received = paymentsData
                .filter((payment) => payment.invoiceId === invoice.id && payment.status === "received")
                .reduce((total, payment) => total + payment.amount, 0);
            const balance = Math.max(invoice.amount - received, 0);

            if (daysLate <= 0 || balance === 0) return [];

            chasedInvoiceNumbers.add(invoice.number);

            return [{
                id: invoice.id,
                client: clientsById[invoice.clientId]?.name ?? "Unknown client",
                note: `${invoice.number} is ${daysLate} ${daysLate === 1 ? "day" : "days"} late`,
                amount: formatCurrency(balance),
                late: true,
                daysLate,
            }];
        })
        .sort((first, second) => second.daysLate - first.daysLate).slice(0, seeAllMissing ? undefined : missingLimits);

    const showAllMissingReceipts = () => {
        setSeeAllMissing(true);
    };

    return (
        <>
            <PageHeader title="Good afternoon, Alex" subtitle="Monday, 26 October">
                <select
                    className="h-10 cursor-pointer border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 text-sm font-bold text-zinc-700 dark:text-zinc-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    aria-label="Date range"
                >
                    <option>Last 6 months</option>
                    <option>This year</option>
                    <option>Last 30 days</option>
                </select>
            </PageHeader>

            <div className="grid gap-6 xl:grid-cols-2">
                <div className="flex flex-col gap-6">
                    <SummaryCard
                        id="owed-h"
                        label="Outstanding balance"
                        title={
                            <>
                                You’re owed {formatCurrency(outstanding.totalOutstanding)}.{" "}
                                <em className="not-italic text-rose-600 dark:text-rose-400">
                                    {formatCurrency(outstanding.overdue)}
                                </em>{" "}
                                of it is late.
                            </>
                        }
                        subtitle={`${outstanding.unpaidInvoiceCount} unpaid invoices across ${outstanding.clientCount} clients.`}
                    >
                        <StackedBar
                            label={`Overdue ${formatCurrency(outstanding.overdue)}, due this week ${formatCurrency(outstanding.dueThisWeek)}, due later ${formatCurrency(outstanding.dueLater)}`}
                            segments={outstanding.segments}
                        />

                        <Legend
                            className="mt-4 gap-y-3 text-zinc-500 dark:text-zinc-400"
                            items={outstanding.segments}
                            valueFirst
                        />
                    </SummaryCard>

                    <Card className="p-5 sm:p-6" aria-labelledby="chase-h">
                        <CardHeader id="chase-h" title="Worth chasing today" linkLabel="See all invoices" onLinkClick={showAllMissingReceipts} />
                        <ul className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800">
                            {invoicesToChase.map((item) => (
                                <li
                                    key={item.id}
                                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_auto_auto]"
                                >
                                    <div>
                                        <div className="text-sm font-medium text-zinc-900 dark:text-white">
                                            {item.client}
                                        </div>
                                        <div
                                            className={`mt-1 text-xs ${item.late ? "text-rose-600 dark:text-rose-400" : "text-zinc-500 dark:text-zinc-400"}`}
                                        >
                                            {item.note}
                                        </div>
                                    </div>
                                    <div className="text-sm font-semibold tabular-nums text-zinc-900 dark:text-white">
                                        {item.amount}
                                    </div>
                                    <Button
                                        name="Send reminder"
                                        variant={item.late ? "primary" : "secondary"}
                                        icon={null}
                                        className="col-span-2 h-9 px-3 text-xs font-medium sm:col-span-1"
                                        type="button"
                                    />
                                </li>
                            ))}
                        </ul>
                    </Card>

                    <Card className="p-5 sm:p-6" aria-labelledby="pay-h">
                        <CardHeader id="pay-h" title="Paid this week" />
                        <ul className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800">
                            {paidThisWeek.map((item) => (
                                <li
                                    key={item.note}
                                    className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                                >
                                    <div className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
                                        {item.client}
                                        <small className="mt-1 block text-xs font-normal text-zinc-500 dark:text-zinc-400">
                                            {item.note}
                                        </small>
                                    </div>
                                    <span className="text-sm font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                                        {item.amount}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Card>
                </div>

                <div className="flex flex-col gap-6">
                    <Card className="p-5 sm:p-6" aria-labelledby="inc-h">
                        <CardHeader id="inc-h" title="Income received" linkLabel="Open report" />
                        <p className="mt-5 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                            {formatCurrency(received)}
                        </p>
                        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                            Since May, up 28% on the previous six months.
                        </p>
                        <BarChart data={incomeReceived} />
                        <Legend className="mt-3 gap-y-2 text-zinc-500 dark:text-zinc-400" items={incomeLegend} />
                    </Card>

                    <Card className="p-5 sm:p-6" aria-labelledby="cl-h">
                        <CardHeader id="cl-h" title="Who pays you most" linkLabel="All clients" />
                        <ProgressList items={incomeByClient} />
                    </Card>
                </div>
            </div>
        </>
    );
}
