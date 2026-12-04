import StatusBadge from "../UI/StatusBadge";
import ActionsMenu from "../common/ActionsMenu";
import { paymentActions, statusStyles } from "../../utils/sharedConstants";

// One payment in the Payments list: stacked on narrow screens, a grid row from @3xl up
// payment: record already formatted by the Payments tab
export default function PaymentRow({ payment, onAction }) {
    const actions = paymentActions[payment.status] || ["view"];
    const amountClass =
        payment.status === "failed" ? "text-zinc-400 dark:text-zinc-500 line-through" : "text-zinc-900 dark:text-white";

    return (
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-t border-zinc-100 dark:border-zinc-800 px-4 py-4 text-sm transition hover:bg-zinc-50/70 dark:hover:bg-zinc-800/50 sm:px-5 @3xl:grid-cols-[4.5rem_minmax(12rem,1fr)_7.5rem_6.5rem_6rem_5rem] @3xl:gap-3">
            <span className="order-6 whitespace-nowrap text-right text-xs text-zinc-500 dark:text-zinc-400 @3xl:order-none @3xl:text-left @3xl:text-sm">
                {payment.dateLabel}
            </span>
            <span className="order-1 min-w-0 @3xl:order-none">
                <b className="block truncate font-medium text-zinc-900 dark:text-white">{payment.client}</b>
                <small className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">{payment.invoiceId}</small>
            </span>
            <span className="order-5 text-xs font-medium text-zinc-600 dark:text-zinc-300 @3xl:order-none">
                {payment.method === "card" ? "Card" : "Bank transfer"}
            </span>
            <StatusBadge
                label={payment.statusLabel}
                className={`order-3 w-fit @3xl:order-none ${statusStyles[payment.status]}`}
            />
            <span className={`order-4 text-right font-medium tabular-nums @3xl:order-none ${amountClass}`}>
                {payment.amountLabel}
            </span>
            <div className="order-2 @3xl:order-none">
                <ActionsMenu
                    actions={actions}
                    entity="payment"
                    item={payment}
                    itemLabel={payment.invoiceId}
                    onAction={onAction}
                />
            </div>
        </div>
    );
}
