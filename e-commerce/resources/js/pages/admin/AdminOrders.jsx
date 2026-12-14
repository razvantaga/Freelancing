import Icon from '@/components/UI/Icon';
import Avatar from '@/components/common/admin/Avatar';
import Chart from '@/components/common/admin/Chart';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import Sidebar from '@/components/common/admin/Sidebar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Topbar from '@/components/common/admin/Topbar';















import { ORDER_FILTERS, ORDER_STAT_CARDS, ORDER_STATUS_TABS, ORDER_TABLE as ORDERS, TREND_TEXT } from '@/lib/adminData.jsx';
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
                                className={
                                    'flex items-center justify-center px-3 py-1.5 text-sm transition-colors ' +
                                    (page === current
                                        ? 'text-white'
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

function OrdersHeader() {
    return (
        <PageHeading
            title="Orders"
            subtitle="Track, fulfil and manage every customer order"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Orders' },
            ]}
        >
            <a
                href="/admin/reports"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="download" size={16} /> Export CSV
            </a>
            <a
                href="/admin/order-detail"
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="plus" size={16} /> Create order
            </a>
        </PageHeading>
    );
}

function OrderStats() {
    return (
        <section className="mb-6" aria-label="Orders by status">
            <div className="grid grid-cols-12 gap-6">
                {ORDER_STAT_CARDS.map((card) => (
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

function OrdersTable() {
    const [selectedIds, setSelectedIds] = useState([]);
    const selectAllRef = useRef(null);
    const total = ORDERS.length;
    const selectedCount = selectedIds.length;

    useEffect(() => {
        if (selectAllRef.current) {
            selectAllRef.current.indeterminate =
                selectedCount > 0 && selectedCount < total;
        }
    }, [selectedCount, total]);

    function handleSelectAll(event) {
        setSelectedIds(
            event.target.checked ? ORDERS.map((order) => order.id) : [],
        );
    }

    function handleSelectItem(id, checked) {
        setSelectedIds((current) =>
            checked
                ? current.concat(id)
                : current.filter((item) => item !== id),
        );
    }

    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="ordersTableTitle"
        >
            <div className="border-b border-brand/10 bg-transparent px-4 py-3 py-4">
                <h2 className="sr-only" id="ordersTableTitle">
                    All orders
                </h2>
                <ul
                    className="flex flex-nowrap gap-4 overflow-x-auto border-b border-brand/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    aria-label="Filter orders by status"
                >
                    {ORDER_STATUS_TABS.map((tab, index) => (
                        <li className="list-none" key={tab.label}>
                            <a
                                className={
                                    'flex items-center px-3 py-2 text-sm whitespace-nowrap transition-colors' +
                                    (index === 0 ? ' bg-brand text-white' : '')
                                }
                                href="#"
                                aria-current={index === 0 ? 'page' : undefined}
                            >
                                {tab.label}{' '}
                                <span
                                    className={
                                        'ms-2 inline-flex items-center px-2 py-0.5 text-xs font-medium whitespace-nowrap ' +
                                        (index === 0
                                            ? 'bg-white/15 text-white'
                                            : 'bg-brand-light text-brand-muted')
                                    }
                                >
                                    {tab.count}
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <TableToolbar
                id="orders"
                placeholder="Search by order, customer or email"
                filters={ORDER_FILTERS}
                selectedCount={selectedCount}
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:hover]:bg-brand-light/30 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">Orders list</caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">
                                <input
                                    className="h-4 w-4 border-brand/15 text-brand"
                                    type="checkbox"
                                    aria-label="Select all orders"
                                    ref={selectAllRef}
                                    checked={
                                        total > 0 && selectedCount === total
                                    }
                                    onChange={handleSelectAll}
                                />
                            </th>
                            <th scope="col">Order</th>
                            <th scope="col">Customer</th>
                            <th
                                scope="col"
                                className="hidden min-[992px]:table-cell"
                            >
                                Payment
                            </th>
                            <th
                                scope="col"
                                className="hidden min-[768px]:table-cell"
                            >
                                Personalization
                            </th>
                            <th scope="col" className="text-right">
                                Items
                            </th>
                            <th scope="col" className="text-right">
                                Total
                            </th>
                            <th scope="col">Status</th>
                            <th scope="col">
                                <span className="sr-only">Actions</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {ORDERS.map((order) => (
                            <tr
                                className="transition-colors hover:bg-brand-background/70"
                                key={order.id}
                            >
                                <td>
                                    <input
                                        className="h-4 w-4 border-brand/15 text-brand"
                                        type="checkbox"
                                        aria-label={'Select order ' + order.id}
                                        checked={selectedIds.includes(order.id)}
                                        onChange={(event) =>
                                            handleSelectItem(
                                                order.id,
                                                event.target.checked,
                                            )
                                        }
                                    />
                                </td>
                                <td className="whitespace-nowrap">
                                    <a
                                        href="/admin/order-detail"
                                        className="font-semibold no-underline"
                                    >
                                        #{order.id}
                                    </a>
                                    <span className="block text-sm text-brand-muted">
                                        {order.date}
                                    </span>
                                </td>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <Avatar
                                            name={order.customer}
                                            color={order.color}
                                            size="sm"
                                        />
                                        <div className="min-w-0">
                                            <span className="block whitespace-nowrap">
                                                {order.customer}
                                            </span>
                                            <span className="block truncate text-sm text-brand-muted">
                                                {order.email}
                                            </span>
                                        </div>
                                    </div>
                                </td>
                                <td className="hidden text-sm whitespace-nowrap min-[992px]:table-cell">
                                    {order.payment}
                                </td>
                                <td className="hidden text-sm text-brand-muted min-[768px]:table-cell">
                                    {order.personalization}
                                </td>
                                <td className="text-right">{order.items}</td>
                                <td className="text-right font-semibold">
                                    ${order.total}
                                </td>
                                <td>
                                    <StatusBadge status={order.status} />
                                </td>
                                <td className="text-right">
                                    <div className="group relative">
                                        <button
                                            type="button"
                                            className="inline-flex items-center justify-center gap-2 border border-0 border-brand/10 bg-white p-2 px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                            data-bs-toggle="dropdown"
                                            aria-expanded="false"
                                            aria-label={
                                                'Actions for order ' + order.id
                                            }
                                        >
                                            <Icon name="more" size={18} />
                                        </button>
                                        <ul className="absolute top-full right-0 z-50 hidden min-w-48 border border-brand/10 bg-white p-2 text-brand shadow-sm group-hover:block focus-within:block">
                                            <li>
                                                <a
                                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                                    href="/admin/order-detail"
                                                >
                                                    <Icon
                                                        name="eye"
                                                        size={16}
                                                    />{' '}
                                                    View details
                                                </a>
                                            </li>
                                            <li>
                                                <a
                                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                                    href="#"
                                                >
                                                    <Icon
                                                        name="printer"
                                                        size={16}
                                                    />{' '}
                                                    Print invoice
                                                </a>
                                            </li>
                                            <li>
                                                <a
                                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                                    href="#"
                                                >
                                                    <Icon
                                                        name="truck"
                                                        size={16}
                                                    />{' '}
                                                    Mark as shipped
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
                                                        name="x-circle"
                                                        size={16}
                                                    />{' '}
                                                    Cancel order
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
                total={1846}
                pages={5}
                current={1}
                label="Orders pagination"
            />
        </section>
    );
}

export default function AdminOrders() {
    useEffect(() => {
        document.title = 'Orders | Northwind Admin';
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
                <Sidebar activeNav="orders" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <OrdersHeader />
                        <OrderStats />
                        <OrdersTable />
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
