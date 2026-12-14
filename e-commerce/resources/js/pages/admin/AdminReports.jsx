import Icon from '@/components/UI/Icon';
import Chart from '@/components/common/admin/Chart';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import PanelHeader from '@/components/common/admin/PanelHeader';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';













import { EXPENSE_BREAKDOWN_CHART, EXPENSES, PROFIT_CHART, REPORT_CARDS, REPORTS, REPORTS_CRUMBS, SUMMARY_ROWS, TREND_TEXT } from '@/lib/adminData.jsx';
import { chartOptions } from '@/utils/adminHelpers';
import { default as React, useEffect, useMemo } from 'react';
import { adminColorClasses } from '../../lib/adminStyles';















function StatCard({ card }) {
    const tone = card.tone || (card.trend === 'up' ? 'success' : 'danger');
    const sparkOptions = useMemo(() => {
        if (!card.sparkline) {
            return null;
        }

        return chartOptions({
            type: 'area',
            sparkline: true,
            height: 44,
            colors: [card.color],
            format: card.format || 'number',
            series: [{ name: card.label, data: card.sparkline }],
        });
    }, [card]);

    return (
        <article className="h-full border border-brand/10 bg-white text-brand">
            <div className="flex h-full flex-col p-6">
                <div className="mb-3 flex items-center justify-between gap-4">
                    <h2 className="mb-0 text-sm text-brand-muted">
                        {card.label}
                    </h2>
                    <span className="shrink-0 text-brand-muted">
                        <Icon name={card.icon} size={18} />
                    </span>
                </div>
                <p className="mb-4 font-display text-3xl tabular-nums">
                    {(card.prefix || '') + card.display + (card.suffix || '')}
                </p>

                <div className="mt-auto flex items-end justify-between gap-2">
                    <p className="mb-0 text-xs text-brand-muted">
                        <span
                            className={
                                'inline-flex items-center gap-1 font-medium ' +
                                (TREND_TEXT[tone] || 'text-brand')
                            }
                        >
                            <Icon
                                name={
                                    card.trend === 'up'
                                        ? 'arrow-up-right'
                                        : 'arrow-down-right'
                                }
                                size={14}
                            />{' '}
                            {card.change}
                        </span>{' '}
                        {card.caption || 'vs last month'}
                    </p>
                    {sparkOptions && (
                        <div className="dash-sparkline shrink-0 overflow-hidden">
                            <Chart
                                id={card.id + 'Spark'}
                                options={sparkOptions}
                                label={card.label + ' trend'}
                                className="h-full min-h-0"
                            />
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}







function ReportsHeader() {
    return (
        <PageHeading
            title="Reports"
            subtitle="Financial results for the fiscal year 2026"
            crumbs={REPORTS_CRUMBS}
        >
            <label htmlFor="reportYear" className="sr-only">
                Fiscal year
            </label>
            <div className="relative">
                <select
                    className="appearance-none border border-brand/15 bg-white py-2.5 pr-10 pl-4 text-sm text-brand transition-colors outline-none focus:border-brand"
                    id="reportYear"
                    name="year"
                    defaultValue="2026"
                >
                    <option value="2026">FY 2026</option>
                    <option value="2025">FY 2025</option>
                </select>
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                    <Icon name="chevron-down" size={16} />
                </span>
            </div>
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="download" size={16} /> Export PDF
            </button>
        </PageHeading>
    );
}

function ReportKpis() {
    return (
        <section className="mb-6" aria-label="Financial indicators">
            <div className="grid grid-cols-12 gap-6">
                {REPORT_CARDS.map((card) => (
                    <div
                        className="col-span-12 min-[576px]:col-span-6 min-[1400px]:col-span-3"
                        key={card.id}
                    >
                        <StatCard card={card} />
                    </div>
                ))}
            </div>
        </section>
    );
}

function ProfitChart() {
    const profitOptions = useMemo(() => chartOptions(PROFIT_CHART), []);

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="profitChartTitle"
        >
            <PanelHeader
                title="Revenue, expenses & profit"
                subtitle="Monthly results, FY 2026"
                id="profitChartTitle"
            />

            <div className="p-6">
                <Chart
                    id="profitChart"
                    options={profitOptions}
                    label="Combined chart of monthly revenue, expenses and profit"
                />
            </div>
        </section>
    );
}

function ExpenseBreakdown() {
    const expenseOptions = useMemo(
        () => chartOptions(EXPENSE_BREAKDOWN_CHART),
        [],
    );

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="expenseBreakdownTitle"
        >
            <PanelHeader
                title="Expense breakdown"
                subtitle="$327.6k total expenses"
                id="expenseBreakdownTitle"
            />

            <div className="p-6">
                <Chart
                    id="expenseBreakdownChart"
                    options={expenseOptions}
                    label="Treemap of expenses by type"
                />

                <ul className="mt-4 mb-0 grid list-none gap-2 p-0">
                    {EXPENSES.map((expense) => (
                        <li
                            className="flex items-center gap-2 text-sm"
                            key={expense.name}
                        >
                            <span
                                className={
                                    'inline-block shrink-0 rounded-full p-1 ' +
                                    adminColorClasses(expense.color, 'solid')
                                }
                                aria-hidden="true"
                            />
                            <span className="grow">{expense.name}</span>
                            <span className="text-brand-muted">
                                {expense.amount}
                            </span>
                            <span className="text-right font-semibold">
                                {expense.share}%
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function MonthlySummary() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="monthlySummaryTitle"
        >
            <PanelHeader
                title="Monthly summary"
                subtitle="Last 6 months"
                id="monthlySummaryTitle"
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">
                        Monthly orders, revenue, expenses and profit
                    </caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">Month</th>
                            <th
                                scope="col"
                                className="hidden text-right min-[768px]:table-cell"
                            >
                                Orders
                            </th>
                            <th scope="col" className="text-right">
                                Revenue
                            </th>
                            <th
                                scope="col"
                                className="hidden text-right min-[768px]:table-cell"
                            >
                                Expenses
                            </th>
                            <th scope="col" className="text-right">
                                Profit
                            </th>
                            <th scope="col" className="text-right">
                                Growth
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {SUMMARY_ROWS.map((row) => {
                            const tone = row.up ? 'success' : 'danger';

                            return (
                                <tr
                                    className="transition-colors hover:bg-brand-background/70"
                                    key={row.month}
                                >
                                    <th scope="row" className="font-semibold">
                                        {row.month}
                                    </th>
                                    <td className="hidden text-right min-[768px]:table-cell">
                                        {row.orders}
                                    </td>
                                    <td className="text-right">
                                        ${row.revenue}
                                    </td>
                                    <td className="hidden text-right text-brand-muted min-[768px]:table-cell">
                                        ${row.expenses}
                                    </td>
                                    <td className="text-right font-semibold">
                                        ${row.profit}{' '}
                                        <span className="block text-sm font-normal text-brand-muted">
                                            {row.margin}
                                        </span>
                                    </td>
                                    <td className="text-right">
                                        <span
                                            className={
                                                'inline-flex items-center px-3 py-1.5 text-xs font-medium whitespace-nowrap ' +
                                                adminColorClasses(tone)
                                            }
                                        >
                                            {row.growth}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                    <tfoot className="border-t-2 border-brand/10">
                        <tr>
                            <th scope="row">Total</th>
                            <td className="hidden text-right font-semibold min-[768px]:table-cell">
                                7,845
                            </td>
                            <td className="text-right font-semibold">
                                $273,000
                            </td>
                            <td className="hidden text-right font-semibold min-[768px]:table-cell">
                                $188,800
                            </td>
                            <td className="text-right font-semibold">
                                $84,200
                            </td>
                            <td className="text-right" />
                        </tr>
                    </tfoot>
                </table>
            </div>
        </section>
    );
}

function ReportDownloads() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="reportDownloadsTitle"
        >
            <PanelHeader
                title="Export reports"
                subtitle="Generated for the selected period"
                id="reportDownloadsTitle"
            />

            <div className="p-6">
                <ul className="mb-0 grid list-none gap-2 p-0">
                    {REPORTS.map((report) => (
                        <li
                            className="flex flex-wrap items-center gap-x-4 gap-y-2 border border-brand/10 p-2"
                            key={report.name}
                        >
                            <span
                                className={
                                    'inline-flex shrink-0 p-2 ' +
                                    adminColorClasses(report.color)
                                }
                            >
                                <Icon name={report.icon} size={16} />
                            </span>
                            <span className="min-w-0 grow">
                                <span className="block text-sm font-semibold">
                                    {report.name}
                                </span>
                                <span className="block truncate text-sm text-brand-muted">
                                    {report.description}
                                </span>
                            </span>
                            <button
                                type="button"
                                className="ms-auto inline-flex min-w-20 items-center justify-center gap-1 gap-2 border border-brand/15 px-3 py-1.5 text-xs font-medium tracking-[0.12em] whitespace-nowrap text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                aria-label={
                                    'Download ' +
                                    report.name +
                                    ' as ' +
                                    report.format
                                }
                            >
                                <Icon name="download" size={14} />{' '}
                                {report.format}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default function AdminReports() {
    useEffect(() => {
        document.title = 'Reports | Northwind Admin';
    }, []);

    return (
        <>
            <a
                className="sr-only absolute top-0 left-0 z-30 m-2 inline-flex items-center bg-brand px-4 py-2 text-xs font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
                href="#dashboard-content"
            >
                Skip to content
            </a>

            <div
                className="flex min-h-screen overflow-x-clip"
                data-dashboard=""
            >
                <Sidebar activeNav="reports" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <ReportsHeader />
                        <ReportKpis />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <ProfitChart />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <ExpenseBreakdown />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-w-0 min-[1200px]:col-span-7">
                                <MonthlySummary />
                            </div>
                            <div className="col-span-12 min-w-0 min-[1200px]:col-span-5">
                                <ReportDownloads />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
