import Icon from '@/components/UI/Icon';
import Avatar from '@/components/common/admin/Avatar';
import Chart from '@/components/common/admin/Chart';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import PanelHeader from '@/components/common/admin/PanelHeader';
import Sidebar from '@/components/common/admin/Sidebar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Topbar from '@/components/common/admin/Topbar';






















import {
    CUSTOMERS,
    MONTHS,
    SEGMENTS,
    STAT_CARDS,
    TREND_TEXT,
} from '@/lib/adminData.jsx';
import { chartOptions } from '@/utils/adminHelpers';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { adminColorClasses } from '../../lib/adminStyles';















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
                <ul className="mb-0 flex items-center gap-1 text-sm">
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







function CustomersHeader() {
    return (
        <PageHeading
            title="Customers"
            subtitle="Understand who buys from you and how often"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Customers' },
            ]}
        >
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="download" size={16} /> Export
            </button>
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="user-plus" size={16} /> Add customer
            </button>
        </PageHeading>
    );
}

function CustomerStats() {
    return (
        <section className="mb-6" aria-label="Customer indicators">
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

function CustomerGrowth() {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'bar',
                height: 320,
                colors: ['primary', 'warning'],
                format: 'number',
                series: [
                    {
                        name: 'New',
                        data: [
                            310, 342, 298, 365, 388, 372, 401, 395, 428, 447,
                            481, 412,
                        ],
                    },
                    {
                        name: 'Returning',
                        data: [
                            212, 228, 219, 246, 262, 271, 289, 284, 307, 326,
                            352, 341,
                        ],
                    },
                ],
                categories: MONTHS,
            }),
        [],
    );

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="customerGrowthTitle"
        >
            <PanelHeader
                title="New vs. returning customers"
                subtitle="Customers who ordered each month"
                id="customerGrowthTitle"
            />

            <div className="p-6">
                <Chart
                    id="customerGrowthChart"
                    options={options}
                    label="Grouped column chart of new and returning customers per month"
                />
            </div>
        </section>
    );
}

function CustomerSegments() {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'donut',
                height: 240,
                colors: ['primary', 'info', 'accent', 'secondary'],
                format: 'percent',
                legend: false,
                series: [8, 34, 46, 12],
                labels: ['VIP', 'Returning', 'New', 'Inactive'],
                total: { label: 'Customers', value: '12.5k' },
            }),
        [],
    );

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="customerSegmentsTitle"
        >
            <PanelHeader
                title="Segments"
                subtitle="Customers by purchase frequency"
                id="customerSegmentsTitle"
            />

            <div className="p-6">
                <Chart
                    id="customerSegmentsChart"
                    options={options}
                    label="Donut chart of customer segments"
                />

                <ul className="mt-4 mb-0 grid list-none gap-2 p-0">
                    {SEGMENTS.map((segment) => (
                        <li
                            className="flex items-center gap-2 text-sm"
                            key={segment.name}
                        >
                            <span
                                className={
                                    'inline-block shrink-0 rounded-full p-1 ' +
                                    adminColorClasses(segment.color, 'solid')
                                }
                                aria-hidden="true"
                            />
                            <span className="grow">
                                {segment.name}{' '}
                                <span className="text-brand-muted">
                                    · {segment.description}
                                </span>
                            </span>
                            <span className="font-semibold">
                                {segment.value}%
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function CustomersTable() {
    const [selected, setSelected] = useState([]);
    const selectAllRef = useRef(null);
    const total = CUSTOMERS.length;

    useEffect(() => {
        selectAllRef.current.indeterminate =
            selected.length > 0 && selected.length < total;
    }, [selected, total]);

    function handleSelectAll(event) {
        setSelected(
            event.target.checked
                ? CUSTOMERS.map((customer) => customer.email)
                : [],
        );
    }

    function handleSelectItem(email, checked) {
        setSelected((current) =>
            checked
                ? [...current, email]
                : current.filter((item) => item !== email),
        );
    }

    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="customersTableTitle"
        >
            <div className="border-b border-brand/10 bg-transparent px-4 py-3 py-4">
                <h2
                    className="mb-0 font-display text-xl text-brand"
                    id="customersTableTitle"
                >
                    All customers
                </h2>
            </div>

            <TableToolbar
                id="customers"
                placeholder="Search by name, email or city"
                filters={[
                    {
                        label: 'Segment',
                        name: 'segment',
                        options: ['VIP', 'Returning', 'New'],
                    },
                ]}
                selected={selected.length}
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:hover]:bg-brand-light/30 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">Customers list</caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">
                                <input
                                    className="h-4 w-4 accent-brand"
                                    type="checkbox"
                                    ref={selectAllRef}
                                    checked={
                                        total > 0 && selected.length === total
                                    }
                                    onChange={handleSelectAll}
                                    aria-label="Select all customers"
                                />
                            </th>
                            <th scope="col">Customer</th>
                            <th
                                scope="col"
                                className="hidden min-[992px]:table-cell"
                            >
                                Location
                            </th>
                            <th scope="col" className="text-right">
                                Orders
                            </th>
                            <th scope="col" className="text-right">
                                Total spent
                            </th>
                            <th
                                scope="col"
                                className="hidden min-[768px]:table-cell"
                            >
                                Customer since
                            </th>
                            <th scope="col">Segment</th>
                            <th scope="col">
                                <span className="sr-only">Actions</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {CUSTOMERS.map((customer) => (
                            <tr
                                className="transition-colors hover:bg-brand-background/70"
                                key={customer.email}
                            >
                                <td>
                                    <input
                                        className="h-4 w-4 accent-brand"
                                        type="checkbox"
                                        checked={selected.includes(
                                            customer.email,
                                        )}
                                        onChange={(event) =>
                                            handleSelectItem(
                                                customer.email,
                                                event.target.checked,
                                            )
                                        }
                                        aria-label={'Select ' + customer.name}
                                    />
                                </td>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <Avatar
                                            name={customer.name}
                                            color={customer.color}
                                            size="sm"
                                        />
                                        <div className="min-w-0">
                                            <a
                                                href="/admin/customer-detail"
                                                className="block font-semibold whitespace-nowrap text-brand no-underline"
                                            >
                                                {customer.name}
                                            </a>
                                            <span className="block truncate text-sm text-brand-muted">
                                                {customer.email}
                                            </span>
                                        </div>
                                    </div>
                                </td>
                                <td className="hidden text-sm whitespace-nowrap min-[992px]:table-cell">
                                    {customer.location}
                                </td>
                                <td className="text-right">
                                    {customer.orders}
                                </td>
                                <td className="text-right font-semibold">
                                    ${customer.spent}
                                </td>
                                <td className="hidden text-sm text-brand-muted min-[768px]:table-cell">
                                    {customer.joined}
                                </td>
                                <td>
                                    <StatusBadge status={customer.segment} />
                                </td>
                                <td className="text-right">
                                    <a
                                        href="/admin/customer-detail"
                                        className="inline-flex items-center justify-center gap-2 border border-0 border-brand/10 bg-white p-2 px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                        aria-label={'View ' + customer.name}
                                    >
                                        <Icon name="chevron-right" size={18} />
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <TableFooter
                shown={8}
                total={12480}
                pages={5}
                current={1}
                label="Customers pagination"
            />
        </section>
    );
}

export default function AdminCustomers() {
    useEffect(() => {
        document.title = 'Customers | Northwind Admin';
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
                <Sidebar activeNav="customers" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <CustomersHeader />
                        <CustomerStats />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <CustomerGrowth />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <CustomerSegments />
                            </div>
                        </div>

                        <CustomersTable />
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
