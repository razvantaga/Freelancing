import Avatar from "@/components/common/admin/Avatar";
import PanelHeader from "@/components/common/admin/PanelHeader";
import StatusBadge from "@/components/common/admin/StatusBadge";
import Icon from "@/components/UI/Icon";

const labelClass = 'mb-1.5 block text-sm font-medium text-brand';
const inputClass =
    'w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand';

// order is the table row; null when creating an order.
// The rows hold only name and email, so phone and address are entered on create.
export default function CustomerCard({ order = null }) {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="orderCustomerTitle"
        >
            <PanelHeader title="Customer" id="orderCustomerTitle">
                <a
                    href="/admin/customer-detail"
                    className="inline-flex items-center justify-center gap-2 border border-0 bg-transparent px-0 px-3 py-1.5 text-xs font-medium text-brand no-underline underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                    View profile
                </a>
            </PanelHeader>

            {order ? (
                <div className="p-6">
                    <div className="mb-4 flex items-center gap-4">
                        <Avatar
                            name={order.customer}
                            color={order.color}
                            size="lg"
                        />
                        <div>
                            <p className="mb-0 font-semibold">
                                {order.customer}
                            </p>
                            <p className="mb-0 text-sm text-brand-muted">
                                {order.items} items · ${order.total}
                            </p>
                        </div>
                    </div>

                    <ul className="mb-0 grid list-none gap-2 p-0 text-sm">
                        <li className="flex items-center gap-2">
                            <Icon
                                name="mail"
                                size={16}
                                className="shrink-0 text-brand-muted"
                            />{' '}
                            <a
                                href={'mailto:' + order.email}
                                className="text-brand no-underline hover:underline"
                            >
                                {order.email}
                            </a>
                        </li>
                    </ul>
                </div>
            ) : (
                <div className="p-6">
                    <div className="mb-4">
                        <label
                            htmlFor="orderCustomerName"
                            className={labelClass}
                        >
                            Customer name
                        </label>
                        <input
                            type="text"
                            id="orderCustomerName"
                            name="customer"
                            placeholder="e.g. Maria Ionescu"
                            className={inputClass}
                        />
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="orderCustomerEmail"
                            className={labelClass}
                        >
                            Email
                        </label>
                        <input
                            type="email"
                            id="orderCustomerEmail"
                            name="email"
                            placeholder="name@example.com"
                            className={inputClass}
                        />
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="orderCustomerPhone"
                            className={labelClass}
                        >
                            Phone
                        </label>
                        <input
                            type="tel"
                            id="orderCustomerPhone"
                            name="phone"
                            placeholder="+40 700 000 000"
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="orderShippingAddress"
                            className={labelClass}
                        >
                            Shipping address
                        </label>
                        <textarea
                            id="orderShippingAddress"
                            name="shipping_address"
                            rows={3}
                            placeholder="Street, number, postal code, city"
                            className={inputClass}
                        />
                    </div>
                </div>
            )}
        </section>
    );
}