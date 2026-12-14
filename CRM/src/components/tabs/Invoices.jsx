import StatsRow from "../common/StatsRow";
import TabTitle from "../common/TabTitle";
import Filter from "../UI/Filter";
import Pagination from "../UI/Pagination";
import Card from "../common/Card";
import ListToolbar from "../common/ListToolbar";
import FilterSelect from "../UI/FilterSelect";
import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import useData from "../../hooks/useData";
import { formatCurrency, formatDate, getChangedFields, getMonthName, getNextId, getTodayDate, updateById } from "../../utils/helpers";
import InvoicesModal from "../invoices-page/InvoicesModal";
import PaymentsModal from "../payments-page/PaymentsModal";
import useToast from "../../hooks/useToast";
import useActivityLog from "../../hooks/useActivityLog";
import DetailsModal from "../common/DetailsModal";
import ConfirmDialog from "../common/ConfirmDialog";
import { limits, statusLabels } from "../../utils/sharedConstants";
import { getInvoiceBalance, getInvoiceTotals } from "../../utils/calculation";
import InvoiceRow from "../invoices-page/InvoiceRow";
import useListFilters from "../../hooks/useListFilters";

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
    cancel: { status: "cancelled", activity: "cancelled", message: (number) => `Invoice ${number} cancelled.` },
};

export default function Invoices({ activeTab, subtitle, statusStyles, name }) {
    const showToast = useToast();
    const { logActivity } = useActivityLog();
    const { clients, invoices: invoiceRecords, setInvoices: setInvoiceRecords, payments, setPayments } = useData();
    const clientsById = Object.fromEntries(clients.map((client) => [client.id, client]));
    const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
    const [editingInvoiceId, setEditingInvoiceId] = useState(null);
    // The invoice shown in the details modal comes from the URL: /invoices/:itemId
    const { itemId } = useParams();
    const navigate = useNavigate();
    const [deletingInvoice, setDeletingInvoice] = useState(null);
    const [payingInvoice, setPayingInvoice] = useState(null);
    const editingInvoice = invoiceRecords.find((invoice) => invoice.id === editingInvoiceId) ?? null;

    const openAddInvoiceModal = () => {
        setEditingInvoiceId(null);
        setIsInvoiceModalOpen(true);
    };

    const invoices = invoiceRecords.map((invoice) => {
        // The client may have been deleted while its invoices were kept
        const client = clientsById[invoice.clientId];

        return {
            ...invoice,
            client: client?.name ?? "Unknown client",
            initials: client?.initials ?? "?",
            email: client?.contact.email ?? "",
            date: formatDate(invoice.issueDate),
            due: formatDate(invoice.dueDate),
            month: getMonthName(invoice.issueDate),
            amountLabel: formatCurrency(invoice.amount),
            // Set only while part of the invoice is paid and part is still owed
            balanceLabel: invoice.paidAmount > 0 && invoice.balance > 0 ? formatCurrency(invoice.balance, 2) : null,
            statusLabel: statusLabels[invoice.status],
        };
    });
    const invoiceMonths = [...new Set(invoices.map((invoice) => invoice.month))];
    const viewingInvoice = invoices.find((invoice) => invoice.id === itemId) ?? null;
    // Older invoices have only an amount, so the breakdown is shown just for invoices with lines
    const viewingTotals = viewingInvoice?.lines?.length ? getInvoiceTotals(viewingInvoice.lines) : null;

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
            navigate(`/invoices/${invoice.id}`);
            return;
        }

        if (action === "edit") {
            setEditingInvoiceId(invoice.id);
            setIsInvoiceModalOpen(true);
            return;
        }

        // Opens the payment form filled with what is still owed; the amount can be lowered for a partial payment
        if (action === "record_payment") {
            if (getInvoiceBalance(invoice, payments) <= 0) {
                showToast(`Invoice ${invoice.number} is already fully paid.`);
                return;
            }

            setPayingInvoice(invoice);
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

    // Money recorded from an invoice has already arrived, so the payment is saved as received
    const savePaymentFromInvoice = (values) => {
        const amount = Number(values.amount);
        const isFullPayment = amount >= getInvoiceBalance(payingInvoice, payments);

        setPayments((currentPayments) => [
            ...currentPayments,
            {
                id: getNextId(currentPayments, "payment", 4),
                invoiceId: values.invoiceId,
                clientId: values.clientId,
                date: values.date,
                amount,
                currency: values.currency,
                method: values.method,
                status: "received",
            },
        ]);
        setPayingInvoice(null);
        showToast(`Payment of ${formatCurrency(amount, 2)} recorded for invoice ${payingInvoice.number}.`);
        logActivity({
            action: "paid",
            section: "Invoices",
            item: payingInvoice.number,
            changes: [
                { field: "status", from: payingInvoice.status, to: isFullPayment ? "paid" : "partially_paid" },
            ],
        });
    };

    const deleteInvoice = (invoice) => {
        setInvoiceRecords((currentInvoices) =>
            currentInvoices.filter((currentInvoice) => currentInvoice.id !== invoice.id),
        );
        showToast(`Invoice ${invoice.number} deleted.`);
        logActivity({ action: "deleted", section: "Invoices", item: invoice.number });
    };

    const saveInvoice = (values) => {
        const lines = values.lines.map((line) => ({
            description: line.description.trim(),
            quantity: Number(line.quantity),
            unitPrice: Number(line.unitPrice),
            discount: Number(line.discount),
            vatRate: Number(line.vatRate),
        }));
        const invoiceFields = {
            number: values.number.trim(),
            clientId: values.clientId,
            issueDate: values.issueDate,
            dueDate: values.dueDate,
            lines,
            // The rest of the app reads `amount`, so it keeps holding the final total
            amount: getInvoiceTotals(lines).total,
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
                        options={["Draft", "Paid", "Partially paid", "Sent", "Overdue"]}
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
                        ...(viewingTotals
                            ? [
                                  { label: "Line items", value: String(viewingTotals.lines.length) },
                                  { label: "Subtotal", value: formatCurrency(viewingTotals.subtotal, 2) },
                                  { label: "Discount", value: `−${formatCurrency(viewingTotals.discount, 2)}` },
                                  { label: "VAT", value: formatCurrency(viewingTotals.vat, 2) },
                              ]
                            : []),
                        { label: "Amount", value: viewingInvoice.amountLabel },
                        { label: "Paid so far", value: formatCurrency(viewingInvoice.paidAmount ?? 0, 2) },
                        { label: "Balance due", value: formatCurrency(viewingInvoice.balance ?? viewingInvoice.amount, 2) },
                    ]}
                    onClose={() => navigate("/invoices")}
                />
            )}

            {/* An unknown or deleted invoice id in the URL goes back to the list */}
            {itemId && !viewingInvoice && <Navigate to="/invoices" replace />}

            {payingInvoice && (
                <PaymentsModal
                    onClose={() => setPayingInvoice(null)}
                    onSavePayment={savePaymentFromInvoice}
                    initialValues={{
                        invoiceId: payingInvoice.id,
                        clientId: payingInvoice.clientId,
                        date: getTodayDate(),
                        amount: String(getInvoiceBalance(payingInvoice, payments)),
                        currency: payingInvoice.currency ?? "USD",
                    }}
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
