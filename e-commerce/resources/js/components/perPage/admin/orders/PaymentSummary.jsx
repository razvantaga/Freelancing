import PanelHeader from "@/components/common/admin/PanelHeader";
import StatusBadge from "@/components/common/admin/StatusBadge";
import Icon from "@/components/UI/Icon";
import { ORDER_FILTERS } from "@/lib/adminData";

// Same options as the payment filter of the orders table.
const PAYMENT_METHODS = ORDER_FILTERS.find(
    (filter) => filter.name === 'payment',
).options;
const NOT_REFUNDABLE = ['Refunded', 'Cancelled'];

// Payment state shown in the badge, derived from the order status.
function paymentStatus(orderStatus) {
    if (orderStatus === 'Pending' || NOT_REFUNDABLE.includes(orderStatus)) {
        return orderStatus;
    }

    return 'Paid';
}

// order is the table row; null when creating an order.
export default function PaymentSummary({ order = null }) {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="orderPaymentTitle"
        >
            <PanelHeader title="Payment" id="orderPaymentTitle">
                {order && <StatusBadge status={paymentStatus(order.status)} />}
            </PanelHeader>

            {order ? (
                <div className="p-6">
                    <dl className="mb-4 text-sm">
                        <div className="flex justify-between gap-4 py-1">
                            <dt className="font-normal text-brand-muted">
                                Items
                            </dt>
                            <dd className="mb-0 font-semibold">
                                {order.items}
                            </dd>
                        </div>
                        <div className="mt-2 flex justify-between gap-4 border-t border-brand/10 pt-2 font-display text-2xl">
                            <dt>Total</dt>
                            <dd className="mb-0">${order.total}</dd>
                        </div>
                    </dl>

                    <div className="flex items-center gap-4 bg-brand-light/30 p-4">
                        <span className="inline-flex shrink-0 bg-primary/10 p-2 text-brand">
                            <Icon name="credit-card" size={16} />
                        </span>
                        <div className="text-sm">
                            <p className="mb-0 font-semibold">
                                {order.payment}
                            </p>
                            <p className="mb-0 text-brand-muted">
                                Placed on {order.date}
                            </p>
                        </div>
                    </div>

                    {!NOT_REFUNDABLE.includes(order.status) && (
                        <button
                            type="button"
                            className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-danger py-2.5 text-xs font-medium tracking-[0.12em] text-danger uppercase transition-colors hover:bg-danger/10 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        >
                            <Icon name="refresh" size={16} /> Issue refund
                        </button>
                    )}
                </div>
            ) : (
                <div className="p-6">
                    <label
                        htmlFor="orderPaymentMethod"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Payment method
                    </label>
                    <div className="relative mb-4">
                        <select
                            id="orderPaymentMethod"
                            name="payment"
                            defaultValue=""
                            className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                        >
                            <option value="" disabled>
                                Select a payment method
                            </option>
                            {PAYMENT_METHODS.map((method) => (
                                <option
                                    key={method}
                                    value={method.toLowerCase()}
                                >
                                    {method}
                                </option>
                            ))}
                        </select>
                        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                            <Icon name="chevron-down" size={16} />
                        </span>
                    </div>
                    <p className="mb-0 text-sm text-brand-muted">
                        The total is calculated once products are added.
                    </p>
                </div>
            )}
        </section>
    );
}