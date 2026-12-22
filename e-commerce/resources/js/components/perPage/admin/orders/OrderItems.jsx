import PanelHeader from "@/components/common/admin/PanelHeader";
import Icon from "@/components/UI/Icon";
import { ORDER_ITEMS } from "@/lib/adminData";

// order is the table row; null when creating an order, which has no items yet.
// The line items are demo data, the rows do not include them.
export default function OrderItems({ order = null }) {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="orderItemsTitle"
        >
            <PanelHeader
                title="Items"
                subtitle={
                    order ? '3 products, 4 units' : 'No products added yet'
                }
                id="orderItemsTitle"
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">
                        Products in this order
                    </caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">Product</th>
                            <th
                                scope="col"
                                className="hidden min-[768px]:table-cell"
                            >
                                Personalization
                            </th>
                            <th scope="col" className="text-right">
                                Price
                            </th>
                            <th scope="col" className="text-right">
                                Qty
                            </th>
                            <th scope="col" className="text-right">
                                Total
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {!order && (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="text-center text-sm text-brand-muted"
                                >
                                    Products added to the order appear here.
                                </td>
                            </tr>
                        )}
                        {order && ORDER_ITEMS.map((item) => (
                            <tr
                                className="transition-colors hover:bg-brand-background/70"
                                key={item.sku}
                            >
                                <td>
                                    <div className="flex items-center gap-4">
                                        <div
                                            className="flex dash-thumb shrink-0 items-center justify-center bg-brand-light/60 text-brand-muted"
                                            role="img"
                                            aria-label={item.name}
                                        >
                                            <Icon name="package" size={20} />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="mb-0 font-semibold whitespace-nowrap">
                                                {item.name}
                                            </p>
                                            <p className="mb-0 text-sm text-brand-muted">
                                                {item.variant} · {item.sku}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="hidden text-sm text-brand-muted min-[768px]:table-cell">
                                    {item.personalization}
                                </td>
                                <td className="text-right">${item.price}</td>
                                <td className="text-right">{item.qty}</td>
                                <td className="text-right font-semibold">
                                    ${item.total}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}