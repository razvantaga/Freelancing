import Icon from '@/components/UI/Icon';
import StatusBadge from '@/components/common/admin/StatusBadge';
import TableFooter from '@/components/common/admin/TableFooter';
import TableToolbar from '@/components/common/admin/TableToolbar';
import {
    PRODUCT_FILTERS,
    PRODUCT_TABLE as PRODUCTS,
} from '@/lib/adminData.jsx';
import { useEffect, useRef, useState } from 'react';

export default function ProductsTable() {
    const [selectedSkus, setSelectedSkus] = useState([]);
    const selectAllRef = useRef(null);
    const total = PRODUCTS.length;
    const selectedCount = selectedSkus.length;

    useEffect(() => {
        if (selectAllRef.current) {
            selectAllRef.current.indeterminate =
                selectedCount > 0 && selectedCount < total;
        }
    }, [selectedCount, total]);

    function handleSelectAll(event) {
        setSelectedSkus(
            event.target.checked ? PRODUCTS.map((product) => product.sku) : [],
        );
    }

    function handleSelectItem(sku, checked) {
        setSelectedSkus((current) =>
            checked
                ? current.concat(sku)
                : current.filter((item) => item !== sku),
        );
    }

    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="productsTableTitle"
        >
            <div className="border-b border-brand/10 bg-transparent px-4 py-3 py-4">
                <h2
                    className="mb-0 font-display text-xl text-brand"
                    id="productsTableTitle"
                >
                    All products
                </h2>
            </div>

            <TableToolbar
                id="products"
                placeholder="Search by name or SKU"
                filters={PRODUCT_FILTERS}
                selected={selectedCount}
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:hover]:bg-brand-light/30 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">Products list</caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">
                                <input
                                    className="h-4 w-4 accent-brand"
                                    type="checkbox"
                                    aria-label="Select all products"
                                    ref={selectAllRef}
                                    checked={
                                        total > 0 && selectedCount === total
                                    }
                                    onChange={handleSelectAll}
                                />
                            </th>
                            <th scope="col">Product</th>
                            <th
                                scope="col"
                                className="hidden min-[992px]:table-cell"
                            >
                                Category
                            </th>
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
                                Stock
                            </th>
                            <th
                                scope="col"
                                className="hidden text-right min-[992px]:table-cell"
                            >
                                Sold
                            </th>
                            <th scope="col">Status</th>
                            <th scope="col">
                                <span className="sr-only">Actions</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {PRODUCTS.map((product) => (
                            <tr
                                className="transition-colors hover:bg-brand-background/70"
                                key={product.sku}
                            >
                                <td>
                                    <input
                                        className="h-4 w-4 accent-brand"
                                        type="checkbox"
                                        aria-label={'Select ' + product.name}
                                        checked={selectedSkus.includes(
                                            product.sku,
                                        )}
                                        onChange={(event) =>
                                            handleSelectItem(
                                                product.sku,
                                                event.target.checked,
                                            )
                                        }
                                    />
                                </td>
                                <td>
                                    <div className="flex items-center gap-4">
                                        <div
                                            className="flex dash-thumb shrink-0 items-center justify-center bg-brand-light/60 text-brand-muted"
                                            role="img"
                                            aria-label={product.name}
                                        >
                                            <Icon name="package" size={20} />
                                        </div>
                                        <div className="min-w-44">
                                            <a
                                                href="/admin/product-edit"
                                                className="font-semibold text-brand no-underline"
                                            >
                                                {product.name}
                                            </a>
                                            <span className="block text-sm text-brand-muted">
                                                {product.sku}
                                            </span>
                                        </div>
                                    </div>
                                </td>
                                <td className="hidden text-sm min-[992px]:table-cell">
                                    {product.category}
                                </td>
                                <td className="hidden text-sm text-brand-muted min-[768px]:table-cell">
                                    {product.personalization}
                                </td>
                                <td className="text-right font-semibold">
                                    ${product.price}
                                </td>
                                <td
                                    className={
                                        'text-right' +
                                        (product.stock < 20
                                            ? ' font-semibold text-danger'
                                            : '')
                                    }
                                >
                                    {product.stock}
                                </td>
                                <td className="hidden text-right min-[992px]:table-cell">
                                    {product.sold}
                                </td>
                                <td>
                                    <StatusBadge status={product.status} />
                                </td>
                                <td className="text-right">
                                    <div className="group relative">
                                        <button
                                            type="button"
                                            className="inline-flex items-center justify-center gap-2 border border-0 border-brand/10 bg-white p-2 px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                            data-bs-toggle="dropdown"
                                            aria-expanded="false"
                                            aria-label={
                                                'Actions for ' + product.name
                                            }
                                        >
                                            <Icon name="more" size={18} />
                                        </button>
                                        <ul className="absolute top-full right-0 z-50 hidden min-w-48 border border-brand/10 bg-white p-2 text-brand shadow-sm group-hover:block focus-within:block">
                                            <li>
                                                <a
                                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                                    href="/admin/product-edit"
                                                >
                                                    <Icon
                                                        name="edit"
                                                        size={16}
                                                    />{' '}
                                                    Edit
                                                </a>
                                            </li>
                                            <li>
                                                <a
                                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                                    href="/shop"
                                                >
                                                    <Icon
                                                        name="eye"
                                                        size={16}
                                                    />{' '}
                                                    View in store
                                                </a>
                                            </li>
                                            <li>
                                                <a
                                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                                    href="#"
                                                >
                                                    <Icon
                                                        name="copy"
                                                        size={16}
                                                    />{' '}
                                                    Duplicate
                                                </a>
                                            </li>
                                            <li>
                                                <hr className="my-1 border-t border-brand/10" />
                                            </li>
                                            <li>
                                                <a
                                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-danger transition-colors hover:bg-danger/5"
                                                    href="#"
                                                >
                                                    <Icon
                                                        name="trash"
                                                        size={16}
                                                    />{' '}
                                                    Delete
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <TableFooter
                shown={8}
                total={248}
                pages={4}
                current={1}
                label="Products pagination"
            />
        </section>
    );
}
