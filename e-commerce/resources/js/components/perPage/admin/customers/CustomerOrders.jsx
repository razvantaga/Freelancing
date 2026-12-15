import PanelHeader from '@/components/common/admin/PanelHeader';
import StatusBadge from '@/components/common/admin/StatusBadge';
import { CUSTOMER_ORDERS } from '@/lib/adminData.jsx';

export default function CustomerOrders() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="customerOrdersTitle"
        >
            <PanelHeader
                title="Order history"
                subtitle="18 orders in total"
                id="customerOrdersTitle"
            >
                <a
                    href="/admin/orders"
                    className="inline-flex items-center border-b border-brand pb-1 text-xs font-medium text-brand no-underline transition-colors hover:text-brand-muted"
                >
                    View all
                </a>
            </PanelHeader>

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_td]:whitespace-nowrap [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">
                        Orders placed by this customer
                    </caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">Order</th>
                            <th scope="col">Date</th>
                            <th scope="col" className="text-right">
                                Items
                            </th>
                            <th scope="col" className="text-right">
                                Total
                            </th>
                            <th scope="col">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {CUSTOMER_ORDERS.map((order) => (
                            <tr
                                className="transition-colors hover:bg-brand-background/70"
                                key={order.id}
                            >
                                <td>
                                    <a
                                        href="/admin/order-detail"
                                        className="font-semibold no-underline"
                                    >
                                        #{order.id}
                                    </a>
                                </td>
                                <td className="text-sm text-brand-muted">
                                    {order.date}
                                </td>
                                <td className="text-right">{order.items}</td>
                                <td className="text-right font-semibold">
                                    ${order.total}
                                </td>
                                <td>
                                    <StatusBadge status={order.status} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
