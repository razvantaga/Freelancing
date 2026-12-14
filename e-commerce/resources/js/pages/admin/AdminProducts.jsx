import Icon from '@/components/UI/Icon';
import Chart from '@/components/common/admin/Chart';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import Sidebar from '@/components/common/admin/Sidebar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Topbar from '@/components/common/admin/Topbar';













import { PRODUCT_FILTERS, PRODUCT_STAT_CARDS, PRODUCT_TABLE as PRODUCTS, TREND_TEXT } from '@/lib/adminData.jsx';
import { sparklineOptions } from '@/utils/adminHelpers';
import React, { useEffect, useMemo, useRef, useState } from 'react';


/* Helper components */













function StatCard({ card }) {
    const tone = card.tone || (card.trend === 'up' ? 'success' : 'danger');
    const sparkOptions = useMemo(
        () =>
            card.sparkline
                ? sparklineOptions({
                      height: 44,
                      colors: [card.color],
                      series: [{ name: card.label, data: card.sparkline }],
                  })
                : null,
        [card],
    );

    return (
        <article className="h-full border border-brand/10 bg-white text-brand">
            <div className="flex h-full flex-col p-6">
                <div className="mb-3 flex items-center justify-between gap-4">
                    <h2 className="mb-0 text-sm text-brand-muted">
                        {card.label}
                    </h2>
                    <span className="shrink-0 text-brand-muted">
                        <Icon name={card.icon} size={18} />
                    </span>
                </div>
                <p className="mb-4 font-display text-3xl tabular-nums">
                    {card.prefix}
                    {card.display}
                    {card.suffix}
                </p>

                <div className="mt-auto flex items-end justify-between gap-2">
                    <p className="mb-0 text-xs text-brand-muted">
                        <span
                            className={
                                'inline-flex items-center gap-1 font-medium ' +
                                (TREND_TEXT[tone] || 'text-brand')
                            }
                        >
                            <Icon
                                name={
                                    card.trend === 'up'
                                        ? 'arrow-up-right'
                                        : 'arrow-down-right'
                                }
                                size={14}
                            />{' '}
                            {card.change}
                        </span>{' '}
                        {card.caption || 'vs last month'}
                    </p>
                    {sparkOptions && (
                        <div className="dash-sparkline shrink-0 overflow-hidden">
                            <Chart
                                id={card.id + 'Spark'}
                                options={sparkOptions}
                                label={card.label + ' trend'}
                                className="h-full min-h-0"
                            />
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}

function TableToolbar({
    id,
    placeholder = 'Search',
    filters = [],
    selectedCount,
}) {
    return (
        <div className="flex flex-wrap items-center gap-2 border-b border-brand/10 p-4">
            <form
                className="w-full min-[768px]:w-auto min-[768px]:grow"
                role="search"
                action="#"
            >
                <label htmlFor={id + 'Search'} className="sr-only">
                    {placeholder}
                </label>
                <div className="flex text-sm">
                    <span className="inline-flex items-center border border-brand/15 bg-brand-light/30 bg-white px-3 py-2 text-sm text-brand-muted">
                        <Icon name="search" size={16} />
                    </span>
                    <input
                        type="search"
                        className="w-full border border-s-0 border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id={id + 'Search'}
                        name="q"
                        placeholder={placeholder}
                    />
                </div>
            </form>
            {filters.map((filter, index) => (
                <React.Fragment key={filter.name}>
                    <label
                        htmlFor={id + 'Filter' + (index + 1)}
                        className="sr-only"
                    >
                        {filter.label}
                    </label>
                    <div className="relative w-full min-[768px]:w-auto">
                        <select
                            className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-4 text-sm text-brand transition-colors outline-none focus:border-brand"
                            id={id + 'Filter' + (index + 1)}
                            name={filter.name}
                        >
                            <option value="">{filter.label}: All</option>
                            {filter.options.map((option) => (
                                <option
                                    value={option.toLowerCase()}
                                    key={option}
                                >
                                    {option}
                                </option>
                            ))}
                        </select>
                        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                            <Icon name="chevron-down" size={16} />
                        </span>
                    </div>
                </React.Fragment>
            ))}
            <p
                className="mb-0 text-sm text-brand-muted min-[992px]:ms-auto"
                hidden={selectedCount === 0}
            >
                <span>{selectedCount}</span> selected
            </p>
        </div>
    );
}

function TableFooter({
    shown,
    total,
    pages,
    current = 1,
    label = 'Table pagination',
}) {
    const pageNumbers = Array.from(
        { length: pages },
        (item, index) => index + 1,
    );

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand/10 bg-transparent px-4 py-3 py-4">
            <p className="mb-0 text-sm text-brand-muted">
                Showing{' '}
                <span className="font-semibold text-brand">{shown}</span> of{' '}
                <span className="font-semibold text-brand">{total}</span>{' '}
                results
            </p>
            <nav aria-label={label}>
                <ul className="mb-0 flex items-center gap-1 text-sm">
                    <li
                        className={
                            'list-none' +
                            (current === 1
                                ? ' pointer-events-none opacity-50'
                                : '')
                        }
                    >
                        <a
                            className="flex items-center justify-center px-3 py-1.5 text-sm text-brand-muted transition-colors hover:bg-brand-light/60"
                            href="#"
                            aria-label="Previous page"
                        >
                            <Icon name="chevron-left" size={14} />
                        </a>
                    </li>
                    {pageNumbers.map((page) => (
                        <li
                            className={
                                'list-none' +
                                (page === current ? ' bg-brand text-white' : '')
                            }
                            aria-current={page === current ? 'page' : undefined}
                            key={page}
                        >
                            <a
                                className="flex items-center justify-center px-3 py-1.5 text-sm text-brand-muted transition-colors hover:bg-brand-light/60"
                                href="#"
                            >
                                {page}
                            </a>
                        </li>
                    ))}
                    <li
                        className={
                            'list-none' +
                            (current === pages
                                ? ' pointer-events-none opacity-50'
                                : '')
                        }
                    >
                        <a
                            className="flex items-center justify-center px-3 py-1.5 text-sm text-brand-muted transition-colors hover:bg-brand-light/60"
                            href="#"
                            aria-label="Next page"
                        >
                            <Icon name="chevron-right" size={14} />
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    );
}

/* Layout */







/* Sections */

function ProductsHeader() {
    return (
        <PageHeading
            title="Products"
            subtitle="Manage your personalizable catalog"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Products' },
            ]}
        >
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="upload" size={16} /> Import
            </button>
            <a
                href="/admin/product-edit"
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="plus" size={16} /> Add product
            </a>
        </PageHeading>
    );
}

function ProductStats() {
    return (
        <section className="mb-6" aria-label="Catalog indicators">
            <div className="grid grid-cols-12 gap-6">
                {PRODUCT_STAT_CARDS.map((card) => (
                    <div
                        className="col-span-12 min-[576px]:col-span-6 min-[1400px]:col-span-3"
                        key={card.id}
                    >
                        <StatCard card={card} />
                    </div>
                ))}
            </div>
        </section>
    );
}

function ProductsTable() {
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
                selectedCount={selectedCount}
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

export default function AdminProducts() {
    useEffect(() => {
        document.title = 'Products | Northwind Admin';
    }, []);

    return (
        <>
            <a
                className="sr-only absolute top-0 left-0 z-30 m-2 inline-flex items-center bg-brand px-4 py-2 text-xs font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
                href="#dashboard-content"
            >
                Skip to content
            </a>

            <div
                className="flex min-h-screen overflow-x-clip"
                data-dashboard=""
            >
                <Sidebar activeNav="products" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <ProductsHeader />
                        <ProductStats />
                        <ProductsTable />
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
