import Avatar from "@/components/common/admin/Avatar";
import PanelHeader from "@/components/common/admin/PanelHeader";
import StatusBadge from "@/components/common/admin/StatusBadge";
import Icon from "@/components/UI/Icon";
import { ORDERS } from "@/lib/adminData";

export default function RecentOrders() {
    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="recentOrdersTitle"
        >
            <PanelHeader
                title="Recent orders"
                subtitle="Latest 6 orders across all channels"
                id="recentOrdersTitle"
            >
                <a
                    href="/admin/orders"
                    className="inline-flex items-center gap-2 border-b border-brand pb-1 text-xs font-medium text-brand no-underline transition-colors hover:text-brand-muted"
                >
                    View all <Icon name="arrow-right" size={14} />
                </a>
            </PanelHeader>

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm">
                    <caption className="sr-only">Recent orders</caption>
                    <thead className="whitespace-nowrap">
                        <tr className="border-b border-brand/10 text-xs text-brand-muted">
                            <th scope="col" className="px-6 py-3 font-medium">
                                Order
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Customer
                            </th>
                            <th
                                scope="col"
                                className="hidden px-6 py-3 font-medium min-[1600px]:table-cell"
                            >
                                Personalization
                            </th>
                            <th
                                scope="col"
                                className="px-6 py-3 text-right font-medium"
                            >
                                Total
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Status
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {ORDERS.slice(0, 6).map((order) => (
                            <tr
                                className="border-b border-brand/10 transition-colors last:border-0 hover:bg-brand-background/70"
                                key={order.id}
                            >
                                <td className="px-6 py-3.5 whitespace-nowrap">
                                    <a
                                        href="/admin/order-detail"
                                        className="font-medium text-brand no-underline hover:underline"
                                    >
                                        #{order.id}
                                    </a>
                                    <span className="block text-xs text-brand-muted">
                                        {order.date}
                                    </span>
                                </td>
                                <td className="px-6 py-3.5">
                                    <div className="flex items-center gap-2">
                                        <Avatar
                                            name={order.customer}
                                            color={order.color}
                                            size="sm"
                                        />
                                        <span className="whitespace-nowrap">
                                            {order.customer}
                                        </span>
                                    </div>
                                </td>
                                <td className="hidden px-6 py-3.5 text-sm text-brand-muted min-[1600px]:table-cell">
                                    {order.personalization}
                                </td>
                                <td className="px-6 py-3.5 text-right font-medium tabular-nums">
                                    ${order.total}
                                </td>
                                <td className="px-6 py-3.5">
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