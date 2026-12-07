import { Link } from '@inertiajs/react';

import SectionHeading from '@/components/common/SectionHeading';
import Icon from '@/components/UI/Icon';
import { currency } from '@/lib/data';
import OrderStatus from './OrderStatus';

export default function OrdersSection({ orders }) {
    return (
        <section>
            <div className="mb-7">
                <SectionHeading
                    title="Order history"
                    description="Keep track of your recent purchases and their status."
                />
            </div>

            {orders.length === 0 ? (
                <div className="border border-brand/10 bg-white px-6 py-16 text-center">
                    <Icon
                        name="package"
                        size={36}
                        className="mx-auto text-brand-muted"
                    />

                    <h3 className="mt-5 font-display text-xl text-brand">
                        No orders yet
                    </h3>

                    <p className="mt-2 text-sm text-brand-muted">
                        Your orders will appear here once you make your first
                        purchase.
                    </p>

                    <Link
                        href="/shop"
                        className="mt-6 inline-flex items-center gap-2 border-b border-brand pb-2 text-sm font-medium text-brand"
                    >
                        Explore the shop
                        <Icon name="arrow" size={16} />
                    </Link>
                </div>
            ) : (
                <div className="overflow-x-auto border border-brand/10 bg-white">
                    <table className="w-full min-w-[650px] text-left">
                        <thead>
                            <tr className="border-b border-brand/10 bg-brand-light/30 text-xs text-brand-muted">
                                <th className="px-5 py-4 font-medium">Order</th>

                                <th className="px-5 py-4 font-medium">Date</th>

                                <th className="px-5 py-4 font-medium">Items</th>

                                <th className="px-5 py-4 font-medium">
                                    Status
                                </th>

                                <th className="px-5 py-4 text-right font-medium">
                                    Total
                                </th>

                                <th className="px-5 py-4 font-medium">Type</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.map((order) => (
                                <tr
                                    key={order.id}
                                    className="border-b border-brand/10 last:border-0"
                                >
                                    <td className="px-5 py-5 text-sm font-medium text-brand">
                                        #{order.number}
                                    </td>

                                    <td className="px-5 py-5 text-sm text-brand-muted">
                                        {order.date}
                                    </td>

                                    <td className="px-5 py-5 text-sm text-brand-muted">
                                        {order.items}
                                    </td>

                                    <td className="px-5 py-5">
                                        <OrderStatus status={order.status} />
                                    </td>

                                    <td className="px-5 py-5 text-right text-sm font-medium text-brand">
                                        {currency}
                                        {Number(order.total).toFixed(2)}
                                    </td>

                                    <td className="px-5 py-5 text-right text-xs text-brand-muted">
                                        Demo order
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}
