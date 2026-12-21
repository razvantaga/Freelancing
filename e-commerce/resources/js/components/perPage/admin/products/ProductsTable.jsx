import Icon from '@/components/UI/Icon';
import StatusBadge from '@/components/common/admin/StatusBadge';
import TableFooter from '@/components/common/admin/TableFooter';
import TableToolbar from '@/components/common/admin/TableToolbar';
import useListFilters from '@/hooks/useListFilters';
import { PRODUCT_FILTERS } from '@/lib/adminData.jsx';
import { router } from '@inertiajs/react';
import { useEffect, useMemo, useRef, useState } from 'react';

function matchesProduct(product, query, filters) {
    const matchesQuery =
        !query ||
        [product.name, product.sku].some((value) =>
            value.toLowerCase().includes(query),
        );

    return (
        matchesQuery &&
        (!filters.category ||
            (product.category ?? '').toLowerCase() === filters.category) &&
        (!filters.status || product.status.toLowerCase() === filters.status)
    );
}

export default function ProductsTable({ products = [], onEditProduct }) {
    const [selectedSkus, setSelectedSkus] = useState([]);
    // Category options come from the categories present in the product list.
    const productFilters = useMemo(() => {
        const categories = [
            ...new Set(products.map((product) => product.category)),
        ]
            .filter(Boolean)
            .sort((first, second) => first.localeCompare(second));

        return PRODUCT_FILTERS.map((filter) =>
            filter.name === 'category'
                ? { ...filter, options: categories }
                : filter,
        );
    }, [products]);
    const selectAllRef = useRef(null);
    const {
        searchQuery,
        setSearchQuery,
        filters,
        setFilter,
        currentPage,
        setCurrentPage,
        filteredItems: filteredProducts,
        paginatedItems: paginatedProducts,
        totalPages,
    } = useListFilters(products, {
        initialFilters: { category: '', status: '' },
        matchesItem: matchesProduct,
        pageSize: 8,
    });
    const total = filteredProducts.length;
    const selectedCount = selectedSkus.length;
    const selectedVisibleCount = filteredProducts.filter((product) =>
        selectedSkus.includes(product.sku),
    ).length;

    useEffect(() => {
        if (selectAllRef.current) {
            selectAllRef.current.indeterminate =
                selectedVisibleCount > 0 && selectedVisibleCount < total;
        }
    }, [selectedVisibleCount, total]);

    function handleSelectAll(event) {
        const visibleSkus = filteredProducts.map((product) => product.sku);

        setSelectedSkus((current) =>
            event.target.checked
                ? [...new Set([...current, ...visibleSkus])]
                : current.filter((sku) => !visibleSkus.includes(sku)),
        );
    }

    function handleSelectItem(sku, checked) {
        setSelectedSkus((current) =>
            checked
                ? current.concat(sku)
                : current.filter((item) => item !== sku),
        );
    }

    function handleDelete(product) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${product.name}"?`,
        );

        if (!confirmed) {
            return;
        }

        router.delete(`/admin/products/${product.id}`, {
            preserveScroll: true,
        });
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
                filters={productFilters}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                filterValues={filters}
                onFilterChange={setFilter}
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
                                        total > 0 &&
                                        selectedVisibleCount === total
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
                        {paginatedProducts.length === 0 && (
                            <tr>
                                <td
                                    className="text-center text-brand-muted"
                                    colSpan={9}
                                >
                                    No products match your search or filters.
                                </td>
                            </tr>
                        )}
                        {paginatedProducts.map((product) => (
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
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onEditProduct(product)
                                                }
                                                className="cursor-pointer text-left font-semibold text-brand no-underline"
                                            >
                                                {product.name}
                                            </button>
                                            <span className="block text-sm text-brand-muted">
                                                {product.sku}
                                            </span>
                                        </div>
                                    </div>
                                </td>
                                <td className="hidden text-sm min-[992px]:table-cell">
                                    {product.category ?? '—'}
                                </td>
                                <td className="hidden text-sm text-brand-muted min-[768px]:table-cell">
                                    {product.personalization}
                                </td>
                                <td className="text-right font-semibold">
                                    {product.price} lei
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
                                                <button
                                                    type="button"
                                                    className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                                    onClick={() =>
                                                        onEditProduct(product)
                                                    }
                                                >
                                                    <Icon
                                                        name="edit"
                                                        size={16}
                                                    />{' '}
                                                    Edit
                                                </button>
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
                                                    onClick={() => handleDelete(product)}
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
                shown={paginatedProducts.length}
                total={total}
                pages={totalPages}
                current={currentPage}
                onPageChange={setCurrentPage}
                label="Products pagination"
            />
        </section>
    );
}
