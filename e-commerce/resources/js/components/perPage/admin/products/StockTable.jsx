import StatusBadge from '@/components/common/admin/StatusBadge';
import TableFooter from '@/components/common/admin/TableFooter';
import TableToolbar from '@/components/common/admin/TableToolbar';
import { PRODUCTS, RESERVED, WAREHOUSES } from '@/lib/adminData.jsx';

export default function StockTable() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="stockTableTitle"
        >
            <div className="border-b border-brand/10 bg-transparent px-4 py-3 py-4">
                <h2
                    className="mb-0 font-display text-xl text-brand"
                    id="stockTableTitle"
                >
                    Stock by product
                </h2>
            </div>

            <TableToolbar
                id="stock"
                placeholder="Search by product or SKU"
                filters={[
                    {
                        label: 'Warehouse',
                        name: 'warehouse',
                        options: ['Bucharest', 'Cluj'],
                    },
                    {
                        label: 'Status',
                        name: 'status',
                        options: ['In stock', 'Low stock', 'Out of stock'],
                    },
                ]}
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:hover]:bg-brand-light/30 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">
                        Stock levels by product
                    </caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">Product</th>
                            <th
                                scope="col"
                                className="hidden min-[768px]:table-cell"
                            >
                                Warehouse
                            </th>
                            <th scope="col" className="text-right">
                                On hand
                            </th>
                            <th scope="col" className="text-right">
                                Reserved
                            </th>
                            <th scope="col" className="text-right">
                                Available
                            </th>
                            <th scope="col">Status</th>
                            <th scope="col">
                                <span className="sr-only">Adjust stock</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {PRODUCTS.map((product, index) => {
                            const reserved = RESERVED[index] || 0;
                            const onHold =
                                reserved <= product.stock
                                    ? reserved
                                    : product.stock;
                            const stockStatus =
                                product.stock === 0
                                    ? 'Out of stock'
                                    : product.stock < 20
                                        ? 'Low stock'
                                        : 'In stock';

                            return (
                                <tr
                                    className="transition-colors hover:bg-brand-background/70"
                                    key={product.sku}
                                >
                                    <td>
                                        <span className="block min-w-40 font-semibold">
                                            {product.name}
                                        </span>
                                        <span className="block text-sm text-brand-muted">
                                            {product.sku}
                                        </span>
                                    </td>
                                    <td className="hidden text-sm min-[768px]:table-cell">
                                        {WAREHOUSES[index]}
                                    </td>
                                    <td className="text-right">
                                        {product.stock}
                                    </td>
                                    <td className="text-right text-brand-muted">
                                        {onHold}
                                    </td>
                                    <td className="text-right font-semibold">
                                        {product.stock - onHold}
                                    </td>
                                    <td>
                                        <StatusBadge status={stockStatus} />
                                    </td>
                                    <td className="text-right">
                                        <label
                                            htmlFor={
                                                'stockAdjust' + (index + 1)
                                            }
                                            className="sr-only"
                                        >
                                            Adjust stock for {product.name}
                                        </label>
                                        <div className="ms-auto flex dash-stock-input text-sm">
                                            <input
                                                type="number"
                                                className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                                id={'stockAdjust' + (index + 1)}
                                                name={
                                                    'adjust[' +
                                                    product.sku +
                                                    ']'
                                                }
                                                placeholder="+/-"
                                            />
                                            <button
                                                type="button"
                                                className="inline-flex items-center justify-center gap-2 border border-brand/15 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                            >
                                                Apply
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <TableFooter
                shown={8}
                total={64}
                pages={8}
                current={1}
                label="Stock pagination"
                listClassName="flex-wrap"
            />
        </section>
    );
}
