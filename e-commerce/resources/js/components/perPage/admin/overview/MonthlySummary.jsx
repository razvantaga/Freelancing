import PanelHeader from "@/components/common/admin/PanelHeader";
import { SUMMARY_ROWS } from "@/lib/adminData";
import { adminColorClasses } from "@/lib/adminStyles";

export default function MonthlySummary() {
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