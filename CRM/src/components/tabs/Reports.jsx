import Card from "../common/Card";
import CardHeader from "../common/CardHeader";
import SummaryCard from "../common/SummaryCard";
import Legend from "../common/Legend";
import ProgressCard from "../common/ProgressCard";
import ProgressList from "../common/ProgressList";
import PageHeader from "../common/PageHeader";
import Button from "../UI/Button";
import BarChart from "../UI/BarChart";
import { accountantExports, chartLegend, profitLossColumns, profitLossRows } from "../../utils/externalData";
import { getIncomeReceived, getIncomeByClient, getTaxProgress, getYearlyFinancialSummary } from "../../utils/calculation";
import { formatCurrency, isInYear, sumBy } from "../../utils/helpers";
import { reportYear } from "../../utils/sharedConstants";
import paymentsData from "../../lib/payments.json";
import invoicesData from "../../lib/invoices.json";
import clientsData from "../../lib/clients.json";
import expensesData from "../../lib/expenses.json";

// Column layout shared by the header and every row of the profit and loss table
const profitLossGrid =
    "grid grid-cols-5 gap-x-2 gap-y-1.5 @2xl:grid-cols-[minmax(7rem,1.4fr)_repeat(5,minmax(4.5rem,1fr))] @2xl:gap-2";

// Row styles by row type: total, category or profit
const profitLossStyles = {
    total: {
        row: "border-zinc-100 dark:border-zinc-800 py-3 text-xs font-medium text-zinc-700 dark:text-zinc-200",
        label: "font-semibold text-zinc-900 dark:text-white",
        values: [
            "",
            "",
            "",
            "font-semibold text-orange-700 dark:text-orange-300",
            "font-semibold text-zinc-900 dark:text-white",
        ],
    },
    category: {
        row: "border-zinc-100 dark:border-zinc-800 py-2.5 text-xs text-zinc-500 dark:text-zinc-400",
        label: "flex items-center gap-2",
        values: ["", "", "", "text-orange-700 dark:text-orange-300", "text-zinc-700 dark:text-zinc-200"],
    },
    profit: {
        row: "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/40 py-3 text-xs font-semibold text-zinc-900 dark:text-white",
        label: "",
        values: ["", "", "", "text-orange-700 dark:text-orange-300", ""],
    },
};

export default function Reports() {
    const taxRate = 0.25;
    const taxSetAside = 4200;

    const incomeReceived = getIncomeReceived(invoicesData, paymentsData, reportYear);

    const incomeByClient = getIncomeByClient(clientsData, paymentsData, reportYear);

    const yearlyIncome = sumBy(incomeReceived, "paid");
    const yearlyExpenses = sumBy(
        expensesData.filter((expense) => isInYear(expense.date, reportYear)),
        "amount",
    );
    const yearlyProfit = yearlyIncome - yearlyExpenses;
    const taxProgress = getTaxProgress(yearlyProfit, taxRate, taxSetAside);

    const paymentsRecords = paymentsData.filter((payment) => isInYear(payment.date, reportYear));
    const expensesRecords = expensesData.filter((expense) => isInYear(expense.date, reportYear));

    const financialSummary = getYearlyFinancialSummary(paymentsRecords, expensesRecords, reportYear);

    return (
        <>
            <PageHeader title="Reports" subtitle="Figures update as you add invoices and expenses">
                <div className="flex flex-col gap-3 sm:flex-row">
                    <select
                        className="h-10 cursor-pointer border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 text-sm font-bold text-zinc-700 dark:text-zinc-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                        aria-label="Period"
                    >
                        <option>2026 so far</option>
                        <option>2025</option>
                        <option>Last 12 months</option>
                    </select>
                    <Button
                        name="Download year-end pack"
                        icon="download"
                        className="h-10 px-4 text-sm font-medium shadow-xs"
                        type="button"
                    />
                </div>
            </PageHeader>

            <SummaryCard
                id="lead-h"
                label="Income and expenses by month"
                title={`So far in ${reportYear} you've earned ${formatCurrency(financialSummary.totalIncome)} and kept ${formatCurrency(financialSummary.netIncome)} after expenses.`}
                subtitle="..."
                className="mb-6"
            >
                <BarChart data={incomeReceived} />
                <Legend className="mt-3 gap-y-2 text-zinc-500 dark:text-zinc-400" items={chartLegend} />
            </SummaryCard>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(20rem,1fr)]">
                <div className="flex flex-col gap-6">
                    <Card className="min-w-0 overflow-hidden" aria-labelledby="pl-h">
                        <CardHeader
                            id="pl-h"
                            title="Profit and loss by quarter"
                            linkLabel="Download PDF"
                            className="border-b border-zinc-200 dark:border-zinc-800 px-5 py-4 sm:px-6"
                        />
                        <div className="@container">
                            <div>
                                <div
                                    className={`${profitLossGrid} bg-zinc-50/70 dark:bg-zinc-800/40 px-5 py-3 text-right text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 sm:px-6`}
                                >
                                    <span className="hidden text-left @2xl:block"></span>
                                    {profitLossColumns.map((column) => (
                                        <span key={column}>{column}</span>
                                    ))}
                                </div>
                                {profitLossRows.map((row) => {
                                    const styles = profitLossStyles[row.type];
                                    return (
                                        <div
                                            key={row.label}
                                            className={`${profitLossGrid} border-t px-5 text-right sm:px-6 ${styles.row}`}
                                        >
                                            <span className={`col-span-5 text-left @2xl:col-span-1 ${styles.label}`}>
                                                {row.color && <i className={`h-2 w-2 rounded-full ${row.color}`} />}
                                                {row.label}
                                            </span>
                                            {row.values.map((value, index) => (
                                                <span key={profitLossColumns[index]} className={styles.values[index]}>
                                                    {value}
                                                </span>
                                            ))}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </Card>

                    <Card className="p-5 sm:p-6" aria-labelledby="ex-h">
                        <CardHeader id="ex-h" title="Download for your accountant" />
                        <ul className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800">
                            {accountantExports.map((item) => (
                                <li
                                    key={item.label}
                                    className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                                >
                                    <div className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
                                        {item.label}
                                        <small className="mt-1 block text-xs font-normal text-zinc-500 dark:text-zinc-400">
                                            {item.description}
                                        </small>
                                    </div>
                                    <div className="flex gap-2">
                                        {item.formats.map((format) => (
                                            <button
                                                key={format}
                                                className="cursor-pointer border border-zinc-800 dark:border-zinc-500 px-3 py-1 text-xs font-bold text-zinc-700 dark:text-zinc-200 transition hover:bg-zinc-50 dark:hover:bg-zinc-800"
                                                type="button"
                                            >
                                                {format}
                                            </button>
                                        ))}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </Card>
                </div>

                <div className="flex flex-col gap-6">
                    <Card className="p-5 sm:p-6" aria-labelledby="cl-h">
                        <CardHeader id="cl-h" title="Income by client" linkLabel="Full list" />
                        <p className="mt-3 text-sm leading-5 text-zinc-500 dark:text-zinc-400">
                            No single client is more than 25% of your income, so losing one wouldn’t sink a month.
                        </p>
                        <ProgressList items={incomeByClient} />
                    </Card>

                    <ProgressCard
                        id="tx-h"
                        title={`Tax for ${reportYear}`}
                        linkLabel="Change rate"
                        amount={formatCurrency(taxProgress.estimatedTax)}
                        description={`Estimated at ${taxRate * 100}% of your ${formatCurrency(yearlyProfit)} profit. You can still reduce this by adding missing receipts.`}
                        progress={{
                            label: taxProgress.progressLabel,
                            percentage: taxProgress.progress,
                            value: formatCurrency(taxProgress.setAside),
                            valueLabel: "set aside",
                            remaining: taxProgress.remainingLabel,
                        }}
                        className="p-5 sm:p-6"
                    />
                </div>
            </div>
        </>
    );
}
