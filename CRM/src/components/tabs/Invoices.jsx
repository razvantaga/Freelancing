import StatsRow from "../common/StatsRow";
import TabTitle from "../common/TabTitle";
import Filter from "../UI/Filter";
import Pagination from "../UI/Pagination";
import Card from "../common/Card";
import ListToolbar from "../common/ListToolbar";
import FilterSelect from "../UI/FilterSelect";
import { useState } from "react";
import clientsData from "../../lib/clients.json";
import invoicesData from "../../lib/invoices.json";
import { formatCurrency, formatDate, getChangedFields, getMonthName, getNextId, updateById } from "../../utils/helpers";
import InvoicesModal from "../invoices-page/InvoicesModal";
import useToast from "../../hooks/useToast";
import useActivityLog from "../../hooks/useActivityLog";
import DetailsModal from "../common/DetailsModal";
import ConfirmDialog from "../common/ConfirmDialog";
import { limits, statusLabels } from "../../utils/sharedConstants";
import InvoiceRow from "../invoices-page/InvoiceRow";
import useListFilters from "../../hooks/useListFilters";

const clientsById = Object.fromEntries(clientsData.map((client) => [client.id, client]));

const initialFilters = { status: "", month: "" };

const matchesInvoice = (invoice, normalizedQuery, filters) => {
    const matchesSearch = [invoice.number, invoice.client, invoice.email, invoice.statusLabel].some((value) =>
        value.toLowerCase().includes(normalizedQuery),
    );

    return (
        (!filters.status || invoice.statusLabel === filters.status) &&
        (!filters.month || invoice.month === filters.month) &&
        matchesSearch
    );
};

const statusChanges = {
    issue: { status: "sent", activity: "issued", message: (number) => `Invoice ${number} issued successfully.` },
    record_payment: {
        status: "paid",
        activity: "paid",
        message: (number) => `Payment recorded for invoice ${number}.`,
    },
    cancel: { status: "cancelled", activity: "cancelled", message: (number) => `Invoice ${number} cancelled.` },
};

export default function Invoices({ activeTab, subtitle, statusStyles, name }) {
    const showToast = useToast();
    const { logActivity } = useActivityLog();
    const [invoiceRecords, setInvoiceRecords] = useState(invoicesData);
    const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
    const [editingInvoiceId, setEditingInvoiceId] = useState(null);
    const [viewingInvoice, setViewingInvoice] = useState(null);
    const [deletingInvoice, setDeletingInvoice] = useState(null);
    const editingInvoice = invoiceRecords.find((invoice) => invoice.id === editingInvoiceId) ?? null;

    const openAddInvoiceModal = () => {
        setEditingInvoiceId(null);
        setIsInvoiceModalOpen(true);
    };

    const invoices = invoiceRecords.map((invoice) => {
        const client = clientsById[invoice.clientId];

        return {
            ...invoice,
            client: client.name,
            initials: client.initials,
            email: client.contact.email,
            date: formatDate(invoice.issueDate),
            due: formatDate(invoice.dueDate),
            month: getMonthName(invoice.issueDate),
            amountLabel: formatCurrency(invoice.amount),
            statusLabel: statusLabels[invoice.status],
        };
    });
    const invoiceMonths = [...new Set(invoices.map((invoice) => invoice.month))];

    const {
        searchQuery,
        setSearchQuery,
        filters,
        setFilter,
        resetFilters,
        currentPage,
        setCurrentPage,
        filteredItems,
        paginatedItems,
        totalPages,
    } = useListFilters(invoices, { initialFilters, matchesItem: matchesInvoice });

    const handleInvoiceAction = (action, invoice) => {
        if (action === "view") {
            setViewingInvoice(invoice);
            return;
        }

        if (action === "edit") {
            setEditingInvoiceId(invoice.id);
            setIsInvoiceModalOpen(true);
            return;
        }

        const statusChange = statusChanges[action];
        if (statusChange) {
            setInvoiceRecords((currentInvoices) =>
                updateById(currentInvoices, invoice.id, { status: statusChange.status }),
            );
            showToast(statusChange.message(invoice.number));
            logActivity({
                action: statusChange.activity,
                section: "Invoices",
                item: invoice.number,
                changes: [{ field: "status", from: invoice.status, to: statusChange.status }],
            });
            return;
        }

        if (action === "delete") {
            setDeletingInvoice(invoice);
        }
    };

    const deleteInvoice = (invoice) => {
        setInvoiceRecords((currentInvoices) =>
            currentInvoices.filter((currentInvoice) => currentInvoice.id !== invoice.id),
        );
        showToast(`Invoice ${invoice.number} deleted.`);
        logActivity({ action: "deleted", section: "Invoices", item: invoice.number });
    };

    const saveInvoice = (values) => {
        const invoiceFields = {
            number: values.number.trim(),
            clientId: values.clientId,
            issueDate: values.issueDate,
            dueDate: values.dueDate,
            amount: Number(values.amount),
        };

        if (editingInvoice) {
            setInvoiceRecords((currentInvoices) => updateById(currentInvoices, editingInvoice.id, invoiceFields));
            setIsInvoiceModalOpen(false);
            setEditingInvoiceId(null);
            showToast(`Invoice ${invoiceFields.number} updated successfully.`);
            logActivity({
                action: "updated",
                section: "Invoices",
                item: invoiceFields.number,
                changes: getChangedFields(editingInvoice, invoiceFields),
            });
            return;
        }

        setInvoiceRecords((currentInvoices) => [
            ...currentInvoices,
            {
                id: getNextId(currentInvoices, "invoice", 4),
                ...invoiceFields,
                currency: "USD",
                status: "sent",
            },
        ]);
        resetFilters();
        setIsInvoiceModalOpen(false);
        showToast("Invoice created successfully.");
        logActivity({ action: "created", section: "Invoices", item: invoiceFields.number });
    };

    return (
        <>
            <TabTitle activeTab={activeTab} subtitle={subtitle} name={name} onClick={openAddInvoiceModal} />
            <StatsRow invoices={invoices} />

            <Card className="overflow-hidden">
                <ListToolbar
                    searchName="invoice"
                    searchQuery={searchQuery}
                    className="border-b border-zinc-200 dark:border-zinc-800"
                    setSearchQuery={setSearchQuery}
                >
                    <Filter name="All" value="all" onSelect={resetFilters} />
                    <FilterSelect
                        label="Invoice status"
                        placeholder="Status"
                        options={["Draft", "Paid", "Sent", "Overdue"]}
                        value={filters.status}
                        onChange={(value) => setFilter("status", value)}
                    />
                    <FilterSelect
                        label="Invoice month"
                        placeholder="Month"
                        options={invoiceMonths}
                        value={filters.month}
                        onChange={(value) => setFilter("month", value)}
                    />
                </ListToolbar>

                <div className="@container">
                    <table className="block w-full text-left @3xl:table @3xl:divide-y @3xl:divide-zinc-200 @3xl:dark:divide-zinc-800">
                        <thead className="hidden bg-zinc-50/70 dark:bg-zinc-800/40 @3xl:table-header-group">
                            <tr>
                                <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                    Invoice
                                </th>
                                <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                    Client
                                </th>
                                <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                    Issue date
                                </th>
                                <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                    Due date
                                </th>
                                <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                    Status
                                </th>
                                <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                    Amount
                                </th>
                                <th>
                                    <span className="sr-only">Actions</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="block divide-y divide-zinc-100 dark:divide-zinc-800 bg-white dark:bg-zinc-900 @3xl:table-row-group">
                            {paginatedItems.length > 0 ? (
                                paginatedItems.map((invoice) => (
                                    <InvoiceRow
                                        key={invoice.id}
                                        invoice={invoice}
                                        statusStyles={statusStyles}
                                        onAction={handleInvoiceAction}
                                    />
                                ))
                            ) : (
                                <tr className="block @3xl:table-row">
                                    <td
                                        colSpan={7}
                                        className="block px-6 py-10 text-center text-sm text-zinc-500 dark:text-zinc-400 @3xl:table-cell"
                                    >
                                        No invoices match your filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <Pagination
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    totalPages={totalPages}
                    totalItems={filteredItems.length}
                    pageSize={limits}
                />
            </Card>

            {isInvoiceModalOpen && (
                <InvoicesModal
                    key={editingInvoice?.id ?? "new"}
                    onClose={() => setIsInvoiceModalOpen(false)}
                    invoices={invoiceRecords}
                    invoice={editingInvoice}
                    onSaveInvoice={saveInvoice}
                />
            )}

            {viewingInvoice && (
                <DetailsModal
                    title={`Invoice ${viewingInvoice.number}`}
                    subtitle={viewingInvoice.client}
                    items={[
                        { label: "Client", value: viewingInvoice.client },
                        { label: "Email", value: viewingInvoice.email },
                        { label: "Issue date", value: viewingInvoice.date },
                        { label: "Due date", value: viewingInvoice.due },
                        { label: "Status", value: viewingInvoice.statusLabel },
                        { label: "Amount", value: viewingInvoice.amountLabel },
                    ]}
                    onClose={() => setViewingInvoice(null)}
                />
            )}

            {deletingInvoice && (
                <ConfirmDialog
                    title="Delete invoice?"
                    description={`Are you sure you want to delete invoice ${deletingInvoice.number}? This action cannot be undone.`}
                    confirmLabel="Delete invoice"
                    onCancel={() => setDeletingInvoice(null)}
                    onConfirm={() => {
                        deleteInvoice(deletingInvoice);
                        setDeletingInvoice(null);
                    }}
                />
            )}
        </>
    );
}
