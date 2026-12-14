import Icon from '@/components/UI/Icon';
import Chart from '@/components/common/admin/Chart';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import PanelHeader from '@/components/common/admin/PanelHeader';
import ProgressBar from '@/components/common/admin/ProgressBar';
import Sidebar from '@/components/common/admin/Sidebar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Topbar from '@/components/common/admin/Topbar';


























import {
    ALERTS,
    PRODUCTS,
    RESERVED,
    STAT_CARDS,
    TREND_TEXT,
    WAREHOUSES,
} from '@/lib/adminData.jsx';
import { chartOptions } from '@/utils/adminHelpers';
import { default as React, useEffect, useMemo } from 'react';
















function TableToolbar({
    id,
    placeholder = 'Search',
    filters = [],
    selected = 0,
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
                hidden={selected === 0}
            >
                <span>{selected}</span> selected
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
                <ul className="mb-0 flex flex-wrap items-center gap-1 text-sm">
                    <li
                        className={
                            current === 1
                                ? 'pointer-events-none list-none opacity-50'
                                : 'list-none'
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
                            className="list-none"
                            aria-current={page === current ? 'page' : undefined}
                            key={page}
                        >
                            <a
                                className={
                                    'flex items-center justify-center px-3 py-1.5 text-sm transition-colors ' +
                                    (page === current
                                        ? 'bg-brand text-white'
                                        : 'text-brand-muted hover:bg-brand-light/60')
                                }
                                href="#"
                            >
                                {page}
                            </a>
                        </li>
                    ))}
                    <li
                        className={
                            current === pages
                                ? 'pointer-events-none list-none opacity-50'
                                : 'list-none'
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



function StatCard({ card }) {
    const tone = card.tone || (card.trend === 'up' ? 'success' : 'danger');
    const sparkOptions = useMemo(
        () =>
            card.sparkline
                ? chartOptions({
                      type: 'area',
                      sparkline: true,
                      height: 44,
                      colors: [card.color],
                      format: card.format || 'number',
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







function InventoryHeader() {
    return (
        <PageHeading
            title="Inventory"
            subtitle="Blank products and print materials in stock"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Inventory' },
            ]}
        >
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="download" size={16} /> Stock report
            </button>
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="truck" size={16} /> New purchase order
            </button>
        </PageHeading>
    );
}

function StockStats() {
    return (
        <section className="mb-6" aria-label="Inventory indicators">
            <div className="grid grid-cols-12 gap-6">
                {STAT_CARDS.map((card) => (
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

function StockMovement() {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'bar',
                height: 320,
                colors: ['success', 'accent'],
                format: 'number',
                absolute: true,
                series: [
                    {
                        name: 'Received',
                        data: [420, 0, 380, 120, 0, 460, 90, 300],
                    },
                    {
                        name: 'Used',
                        data: [-312, -298, -341, -326, -357, -372, -389, -402],
                    },
                ],
                categories: [
                    'W40',
                    'W41',
                    'W42',
                    'W43',
                    'W44',
                    'W45',
                    'W46',
                    'W47',
                ],
                stacked: true,
            }),
        [],
    );

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="stockMovementTitle"
        >
            <PanelHeader
                title="Stock movement"
                subtitle="Units received vs. units used, last 8 weeks"
                id="stockMovementTitle"
            />

            <div className="p-6">
                <Chart
                    id="stockMovementChart"
                    options={options}
                    label="Diverging column chart of stock received and used per week"
                />
            </div>
        </section>
    );
}

function StockAlerts() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="stockAlertsTitle"
        >
            <PanelHeader
                title="Restock alerts"
                subtitle="Items below their minimum level"
                id="stockAlertsTitle"
            />

            <div className="p-6">
                <ul className="mb-0 grid list-none gap-4 p-0">
                    {ALERTS.map((item) => (
                        <li
                            className="border border-brand/10 p-4"
                            key={item.sku}
                        >
                            <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                                <div className="min-w-0 flex-1 basis-44">
                                    <p className="mb-0 text-sm font-semibold">
                                        {item.name}
                                    </p>
                                    <p className="mb-0 text-sm text-brand-muted">
                                        {item.sku} ·{' '}
                                        <span className="whitespace-nowrap">
                                            {item.stock} of min. {item.min}
                                        </span>
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    className="inline-flex items-center justify-center gap-2 border border-brand/15 px-3 py-1.5 text-xs font-medium tracking-[0.12em] whitespace-nowrap text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                >
                                    Restock
                                </button>
                            </div>
                            <ProgressBar
                                value={item.level}
                                color={item.color}
                                label={item.name + ' stock level'}
                                className="h-1.5! [&>div]:opacity-70"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function StockTable() {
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
            />
        </section>
    );
}

export default function AdminInventory() {
    useEffect(() => {
        document.title = 'Inventory | Northwind Admin';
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
                <Sidebar activeNav="inventory" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <InventoryHeader />
                        <StockStats />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <StockMovement />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <StockAlerts />
                            </div>
                        </div>

                        <StockTable />
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
