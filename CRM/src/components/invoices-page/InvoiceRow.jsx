import StatusBadge from "../UI/StatusBadge";
import ActionsMenu from "../common/ActionsMenu";
import { invoiceActions } from "../../utils/sharedConstants";

// One invoice in the Invoices table: a card on narrow screens, a table row from @3xl up
// invoice: record already formatted by the Invoices tab; statusStyles: badge classes by status label
export default function InvoiceRow({ invoice, statusStyles, onAction }) {
    const actions = invoiceActions[invoice.status] || ["view"];

    return (
        <tr className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-4 py-4 transition hover:bg-zinc-50/70 dark:hover:bg-zinc-800/50 sm:px-5 @3xl:table-row @3xl:p-0">
            <td className="order-3 text-sm font-medium text-orange-700 dark:text-orange-300 @3xl:table-cell @3xl:whitespace-nowrap @3xl:px-6 @3xl:py-4">
                {invoice.number}
            </td>
            <td className="order-1 min-w-0 @3xl:table-cell @3xl:whitespace-nowrap @3xl:px-6 @3xl:py-4">
                <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200">
                        {invoice.initials}
                    </span>
                    <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-zinc-900 dark:text-white">
                            {invoice.client}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-zinc-500 dark:text-zinc-400">
                            {invoice.email}
                        </span>
                    </span>
                </div>
            </td>
            <td className="order-5 text-xs text-zinc-600 dark:text-zinc-300 @3xl:table-cell @3xl:whitespace-nowrap @3xl:px-6 @3xl:py-4 @3xl:text-sm">
                <span className="text-zinc-400 dark:text-zinc-500 @3xl:hidden">Issued </span>
                {invoice.date}
            </td>
            <td className="order-6 text-right text-xs text-zinc-600 dark:text-zinc-300 @3xl:table-cell @3xl:whitespace-nowrap @3xl:px-6 @3xl:py-4 @3xl:text-left @3xl:text-sm">
                <span className="text-zinc-400 dark:text-zinc-500 @3xl:hidden">Due </span>
                {invoice.due}
            </td>
            <td className="order-7 col-span-2 @3xl:table-cell @3xl:whitespace-nowrap @3xl:px-6 @3xl:py-4">
                <StatusBadge label={invoice.statusLabel} className={statusStyles[invoice.statusLabel]} />
            </td>
            <td className="order-4 text-right text-sm font-semibold tabular-nums text-zinc-900 dark:text-white @3xl:table-cell @3xl:whitespace-nowrap @3xl:px-6 @3xl:py-4">
                {invoice.amountLabel}
                {/* Only invoices with part of the money received show what is still owed */}
                {invoice.balanceLabel && (
                    <span className="mt-0.5 block text-xs font-normal text-zinc-500 dark:text-zinc-400">
                        {invoice.balanceLabel} due
                    </span>
                )}
            </td>
            <td className="order-2 text-right @3xl:table-cell @3xl:px-4 @3xl:py-4">
                <ActionsMenu
                    actions={actions}
                    entity="invoice"
                    item={invoice}
                    itemLabel={invoice.number}
                    onAction={onAction}
                />
            </td>
        </tr>
    );
}
