import Avatar from '@/components/common/admin/Avatar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import TableFooter from '@/components/common/admin/TableFooter';
import TableToolbar from '@/components/common/admin/TableToolbar';
import Icon from '@/components/UI/Icon';
import useListFilters from '@/hooks/useListFilters';
import { ORDER_FILTERS, ORDER_STATUS_TABS, ORDERS } from '@/lib/adminData';
import { useEffect, useRef, useState } from 'react';

function matchesOrder(order, query, filters) {
    const matchesQuery =
        !query ||
        [order.id, order.customer, order.email].some((value) =>
            value.toLowerCase().includes(query),
        );

    return (
        matchesQuery &&
        (!filters.status || order.status.toLowerCase() === filters.status) &&
        (!filters.payment || order.payment.toLowerCase() === filters.payment) &&
        (!filters.personalization ||
            order.personalization.toLowerCase() === filters.personalization)
    );
}

// Number of orders per status, keyed by the lowercase status.
function countOrdersByStatus(orders) {
    return orders.reduce((counts, order) => {
        const status = order.status.toLowerCase();
        counts[status] = (counts[status] ?? 0) + 1;
        return counts;
    }, {});
}

const STATUS_COUNTS = countOrdersByStatus(ORDERS);

export default function OrdersTable({ onOpenOrder }) {
    const [selectedIds, setSelectedIds] = useState([]);
    const selectAllRef = useRef(null);
    const {
        searchQuery,
        setSearchQuery,
        filters,
        setFilter,
        resetFilters,
        currentPage,
        setCurrentPage,
        filteredItems: filteredOrders,
        paginatedItems: paginatedData,
        totalPages,
    } = useListFilters(ORDERS, {
        initialFilters: { status: '', payment: '', personalization: '' },
        matchesItem: matchesOrder,
        pageSize: 8,
    });

    const total = filteredOrders.length;
    // Only selected orders that match the current search and filters count.
    const selectedVisibleCount = filteredOrders.filter((order) =>
        selectedIds.includes(order.id),
    ).length;

    useEffect(() => {
        if (selectAllRef.current) {
            selectAllRef.current.indeterminate =
                selectedVisibleCount > 0 && selectedVisibleCount < total;
        }
    }, [selectedVisibleCount, total]);

    function handleSelectAll(event) {
        setSelectedIds((current) =>
            event.target.checked
                ? [
                      ...new Set([
                          ...current,
                          ...filteredOrders.map((order) => order.id),
                      ]),
                  ]
                : current.filter(
                      (id) => !filteredOrders.some((order) => order.id === id),
                  ),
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
                    {ORDER_STATUS_TABS.map((tab, index) => {
                        // The first tab ("All") clears the status filter.
                        const tabStatus =
                            index === 0 ? '' : tab.label.toLowerCase();
                        const isActive = filters.status === tabStatus;

                        return (
                            <li className="list-none" key={tab.label}>
                                <a
                                    className={
                                        'flex items-center px-3 py-2 text-sm whitespace-nowrap transition-colors' +
                                        (isActive ? ' bg-brand text-white' : '')
                                    }
                                    href="#"
                                    aria-current={isActive ? 'page' : undefined}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        setFilter('status', tabStatus);
                                    }}
                                >
                                    {tab.label}{' '}
                                    <span
                                        className={
                                            'ms-2 inline-flex items-center px-2 py-0.5 text-xs font-medium whitespace-nowrap ' +
                                            (isActive
                                                ? 'bg-white/15 text-white'
                                                : 'bg-brand-light text-brand-muted')
                                        }
                                    >
                                        {index === 0
                                            ? ORDERS.length
                                            : (STATUS_COUNTS[tabStatus] ?? 0)}
                                    </span>
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <TableToolbar
                id="orders"
                placeholder="Search by order, customer or email"
                filters={ORDER_FILTERS}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                filterValues={filters}
                onFilterChange={setFilter}
                onReset={resetFilters}
                selected={selectedVisibleCount}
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
                                        total > 0 &&
                                        selectedVisibleCount === total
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
                        {paginatedData.length === 0 && (
                            <tr>
                                <td
                                    className="text-center text-brand-muted"
                                    colSpan={9}
                                >
                                    No orders match your search or filters.
                                </td>
                            </tr>
                        )}
                        {paginatedData.map((order) => (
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
                                    <button
                                        type="button"
                                        onClick={() => onOpenOrder(order)}
                                        className="cursor-pointer font-semibold no-underline"
                                    >
                                        #{order.id}
                                    </button>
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
                                                <button
                                                    type="button"
                                                    className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                                    onClick={() =>
                                                        onOpenOrder(order)
                                                    }
                                                >
                                                    <Icon
                                                        name="eye"
                                                        size={16}
                                                    />{' '}
                                                    View details
                                                </button>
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
                shown={paginatedData.length}
                total={total}
                pages={totalPages}
                current={currentPage}
                onPageChange={setCurrentPage}
                label="Orders pagination"
            />
        </section>
    );
}
