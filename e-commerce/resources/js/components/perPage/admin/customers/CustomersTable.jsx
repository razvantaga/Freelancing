import Icon from '@/components/UI/Icon';
import Avatar from '@/components/common/admin/Avatar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import TableFooter from '@/components/common/admin/TableFooter';
import TableToolbar from '@/components/common/admin/TableToolbar';
import useListFilters from '@/hooks/useListFilters';
import { CUSTOMERS } from '@/lib/adminData.jsx';
import { useEffect, useRef, useState } from 'react';

function matchesCustomer(customer, query, filters) {
    const matchesQuery =
        !query ||
        [customer.name, customer.email, customer.location].some((value) =>
            value.toLowerCase().includes(query),
        );

    return (
        matchesQuery &&
        (!filters.segment || customer.segment.toLowerCase() === filters.segment)
    );
}

export default function CustomersTable() {
    const [selected, setSelected] = useState([]);
    const selectAllRef = useRef(null);
    const {
        searchQuery,
        setSearchQuery,
        filters,
        setFilter,
        currentPage,
        setCurrentPage,
        filteredItems: filteredCustomers,
        paginatedItems: paginatedCustomers,
        totalPages,
    } = useListFilters(CUSTOMERS, {
        initialFilters: { segment: '' },
        matchesItem: matchesCustomer,
        pageSize: 8,
    });
    const total = filteredCustomers.length;
    const selectedVisibleCount = filteredCustomers.filter((customer) =>
        selected.includes(customer.email),
    ).length;

    useEffect(() => {
        selectAllRef.current.indeterminate =
            selectedVisibleCount > 0 && selectedVisibleCount < total;
    }, [selectedVisibleCount, total]);

    function handleSelectAll(event) {
        const visibleEmails = filteredCustomers.map(
            (customer) => customer.email,
        );

        setSelected((current) =>
            event.target.checked
                ? [...new Set([...current, ...visibleEmails])]
                : current.filter((email) => !visibleEmails.includes(email)),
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
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                filterValues={filters}
                onFilterChange={setFilter}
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
                                        total > 0 &&
                                        selectedVisibleCount === total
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
                        {paginatedCustomers.length === 0 && (
                            <tr>
                                <td
                                    className="text-center text-brand-muted"
                                    colSpan={8}
                                >
                                    No customers match your search or filters.
                                </td>
                            </tr>
                        )}
                        {paginatedCustomers.map((customer) => (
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
                shown={paginatedCustomers.length}
                total={total}
                pages={totalPages}
                current={currentPage}
                onPageChange={setCurrentPage}
                label="Customers pagination"
            />
        </section>
    );
}
