import ActionsMenu from "../common/ActionsMenu";

// Every expense offers the same actions, whatever its receipt status
const expenseActions = ["view", "edit", "delete"];

// One expense in the Expenses list: stacked on narrow screens, a grid row from @3xl up
// expense: record already formatted by the Expenses tab
export default function ExpenseRow({ expense, onAction }) {
    const receiptClass =
        expense.receipt === "missing" ? "text-red-700 dark:text-red-400" : "text-emerald-700 dark:text-emerald-400";

    return (
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-t border-zinc-100 dark:border-zinc-800 px-4 py-4 text-sm transition hover:bg-zinc-50/70 dark:hover:bg-zinc-800/50 sm:px-5 @3xl:grid-cols-[4.5rem_minmax(12rem,1fr)_7rem_7rem_5.5rem_5rem] @3xl:gap-3">
            <span className="order-6 whitespace-nowrap text-right text-xs text-zinc-500 dark:text-zinc-400 @3xl:order-none @3xl:text-left @3xl:text-sm">
                {expense.dateLabel}
            </span>
            <span className="order-1 min-w-0 @3xl:order-none">
                <b className="block truncate font-medium text-zinc-900 dark:text-white">{expense.service}</b>
                <small className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">Monthly plan</small>
            </span>
            <span className="order-3 w-fit bg-orange-50 dark:bg-orange-500/10 px-2.5 py-1 text-xs font-medium text-orange-700 dark:text-orange-300 @3xl:order-none">
                {expense.category}
            </span>
            <span
                className={`order-5 inline-flex items-center gap-1 text-xs font-medium @3xl:order-none ${receiptClass}`}
            >
                {expense.receipt === "attached" && (
                    <svg
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                    >
                        <path d="M20 6 9 17l-5-5" />
                    </svg>
                )}
                {expense.receipt}
            </span>
            <span className="order-4 text-right font-medium tabular-nums text-zinc-900 dark:text-white @3xl:order-none">
                ${expense.amount}
            </span>
            <div className="order-2 @3xl:order-none">
                <ActionsMenu
                    actions={expenseActions}
                    entity="expense"
                    item={expense}
                    itemLabel={expense.service}
                    onAction={onAction}
                />
            </div>
        </div>
    );
}
