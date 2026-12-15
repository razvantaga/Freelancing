import Chart from "@/components/common/admin/Chart";
import PanelHeader from "@/components/common/admin/PanelHeader";
import { EXPENSE_BREAKDOWN_CHART, EXPENSES } from "@/lib/adminData";
import { adminColorClasses } from "@/lib/adminStyles";
import { chartOptions } from "@/utils/adminHelpers";
import { useMemo } from "react";

export default function ExpenseBreakdown() {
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