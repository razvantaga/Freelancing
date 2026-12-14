import TabTitle from "../common/TabTitle";
import Filter from "../UI/Filter";
import Pagination from "../UI/Pagination";
import Card from "../common/Card";
import CardHeader from "../common/CardHeader";
import SummaryCard from "../common/SummaryCard";
import MetricTile from "../common/MetricTile";
import ProgressCard from "../common/ProgressCard";
import ProgressList from "../common/ProgressList";
import ListToolbar from "../common/ListToolbar";
import FilterSelect from "../UI/FilterSelect";
import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import useData from "../../hooks/useData";
import { formatCurrency, formatDate, getChangedFields, getMonthName, getNextId, getTodayDate, updateById } from "../../utils/helpers";
import PaymentsModal from "../payments-page/PaymentsModal";
import useToast from "../../hooks/useToast";
import useActivityLog from "../../hooks/useActivityLog";
import { paymentsNeedingAttention } from "../../utils/externalData";
import { limits, statusLabelsPayments } from "../../utils/sharedConstants";
import PaymentRow from "../payments-page/PaymentRow";
import DetailsModal from "../common/DetailsModal";
import ConfirmDialog from "../common/ConfirmDialog";
import useListFilters from "../../hooks/useListFilters";
import NeedsAttention from "../payments-page/NeedsAttention";

const initialFilters = { status: "", month: "" };

const matchesPayment = (payment, normalizedQuery, filters) => {
    const matchesSearch = [payment.invoiceId, payment.client, payment.email, payment.statusLabel].some((value) =>
        value.toLowerCase().includes(normalizedQuery),
    );

    return (
        (!filters.status || payment.statusLabel === filters.status) &&
        (!filters.month || payment.month === filters.month) &&
        matchesSearch
    );
};

export default function Payments({ activeTab, subtitle, name }) {
    const showToast = useToast();
    const { logActivity } = useActivityLog();
    const { clients, payments: paymentsRecords, setPayments: setPaymentsRecords } = useData();
    const clientsById = Object.fromEntries(clients.map((client) => [client.id, client]));
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [editingPaymentId, setEditingPaymentId] = useState(null);
    // The payment shown in the details modal comes from the URL: /payments/:itemId
    const { itemId } = useParams();
    const navigate = useNavigate();
    const [deletingPayment, setDeletingPayment] = useState(null);
    const [refundingPayment, setRefundingPayment] = useState(null);
    const editingPayment = paymentsRecords.find((payment) => payment.id === editingPaymentId) ?? null;

    const openAddPaymentModal = () => {
        setEditingPaymentId(null);
        setIsPaymentModalOpen(true);
    };

    const payments = paymentsRecords.map((payment) => {
        // The client may have been deleted while its payments were kept
        const client = clientsById[payment.clientId];

        return {
            ...payment,
            client: client?.name ?? "Unknown client",
            initials: client?.initials ?? "?",
            email: client?.contact.email ?? "",
            dateLabel: formatDate(payment.date),
            month: getMonthName(payment.date),
            amountLabel: formatCurrency(payment.amount),
            statusLabel: statusLabelsPayments[payment.status],
        };
    });

    const paymentMonths = [...new Set(payments.map((payment) => payment.month))];
    const selectedPayment = payments.find((payment) => payment.id === itemId) ?? null;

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
    } = useListFilters(payments, { initialFilters, matchesItem: matchesPayment });

    const handlePaymentAction = (action, payment) => {
        switch (action) {
            case "view":
                navigate(`/payments/${payment.id}`);
                break;

            case "edit":
                setEditingPaymentId(payment.id);
                setIsPaymentModalOpen(true);
                break;

            case "delete":
                setDeletingPayment(payment);
                break;

            // The money arrived, so the payment now counts towards its invoice
            case "mark_received":
                setPaymentsRecords((currentPayments) =>
                    updateById(currentPayments, payment.id, { status: "received" }),
                );
                showToast(`Payment from ${payment.client} marked as received.`);
                logActivity({
                    action: "paid",
                    section: "Payments",
                    item: `Payment from ${payment.client}`,
                    changes: [{ field: "status", from: payment.status, to: "received" }],
                });
                break;

            case "refund":
                // Feature planned for a later stage
                // Asks for confirmation first, see refundPayment
                setRefundingPayment(payment);
                break;

            default:
                break;
        }
    };

    // The money goes back to the client: the payment stops counting towards its invoice,
    // so the invoice balance grows again and its status is recalculated
    const refundPayment = (payment) => {
        setPaymentsRecords((currentPayments) => updateById(currentPayments, payment.id, { status: "refunded" }));
        showToast(`Payment from ${payment.client} refunded.`);
        logActivity({
            action: "refunded",
            section: "Payments",
            item: `Payment from ${payment.client}`,
            changes: [{ field: "status", from: payment.status, to: "refunded" }],
        });
    };

    const deletePayment = (payment) => {
        setPaymentsRecords((currentPayments) =>
            currentPayments.filter((currentPayment) => currentPayment.id !== payment.id),
        );
        showToast(`Payment from ${payment.client} deleted.`);
        logActivity({ action: "deleted", section: "Payments", item: `Payment from ${payment.client}` });
    };

    const savePayment = (values) => {
        const paymentFields = {
            invoiceId: values.invoiceId,
            clientId: values.clientId,
            date: values.date,
            amount: Number(values.amount),
            currency: values.currency,
            method: values.method,
        };

        if (editingPayment) {
            setPaymentsRecords((currentPayments) => updateById(currentPayments, editingPayment.id, paymentFields));
            setIsPaymentModalOpen(false);
            setEditingPaymentId(null);
            showToast("Payment updated successfully.");
            logActivity({
                action: "updated",
                section: "Payments",
                item: `Payment from ${clientsById[paymentFields.clientId]?.name ?? "unknown client"}`,
                changes: getChangedFields(editingPayment, paymentFields),
            });
            return;
        }

        setPaymentsRecords((currentPayments) => [
            ...currentPayments,
            {
                id: getNextId(currentPayments, "payment", 4),
                ...paymentFields,
                status: "pending",
            },
        ]);
        resetFilters();
        setIsPaymentModalOpen(false);
        showToast("Payment recorded successfully.");
        logActivity({
            action: "created",
            section: "Payments",
            item: `Payment from ${clientsById[paymentFields.clientId]?.name ?? "unknown client"}`,
        });
    };

    const cardPaymentMethods = paymentsRecords.filter((payment) => payment.method === "card");
    const bankTransferPaymentMethods = paymentsRecords.filter((payment) => payment.method === "bank_transfer");

    const cardPaymentPercentage =
        paymentsRecords.length > 0 ? (cardPaymentMethods.length / paymentsRecords.length) * 100 : 0;
    const bankTransferPaymentPercentage =
        paymentsRecords.length > 0 ? (bankTransferPaymentMethods.length / paymentsRecords.length) * 100 : 0;

    const paymentMethods = [
        {
            label: "Bank transfer",
            value: `${bankTransferPaymentPercentage.toFixed(0)}%`,
            width: `w-[${bankTransferPaymentPercentage.toFixed(0)}%]`,
        },
        {
            label: "Card",
            value: `${cardPaymentPercentage.toFixed(0)}%`,
            width: `w-[${cardPaymentPercentage.toFixed(0)}%]`,
        },
    ];

    const receivedPaymentsAmount = paymentsRecords
        .filter((payment) => payment.status === "received")
        .reduce((total, payment) => total + payment.amount, 0);
    const processingPaymentsAmount = paymentsRecords
        .filter((payment) => payment.status === "pending")
        .reduce((total, payment) => total + payment.amount, 0);
    const failedPaymentsAmount = paymentsRecords
        .filter((payment) => payment.status === "failed")
        .reduce((total, payment) => total + payment.amount, 0);

    return (
        <>
            <TabTitle activeTab={activeTab} subtitle={subtitle} name={name} onClick={openAddPaymentModal} />

            <SummaryCard
                id="lead-h"
                label="Payments summary"
                title={
                    <>
                        You’ve received {formatCurrency(receivedPaymentsAmount)} in {getMonthName(getTodayDate())} .{" "}
                        <em className="not-italic text-amber-600 dark:text-amber-400">{formatCurrency(processingPaymentsAmount)}</em> is still processing.
                    </>
                }
                subtitle="One card payment failed and needs a retry."
                className="mb-6"
            >
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <MetricTile label="Received" value={`${formatCurrency(receivedPaymentsAmount)}`} size="lg" />
                    <MetricTile
                        label="Processing"
                        value={`${formatCurrency(processingPaymentsAmount)}`}
                        tone="amber"
                        size="lg"
                    />
                    <MetricTile
                        label="Failed"
                        value={`${formatCurrency(failedPaymentsAmount)}`}
                        tone="rose"
                        size="lg"
                    />
                </div>
            </SummaryCard>

            <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
                <Card className="min-w-0 overflow-hidden" aria-label="Payment list">
                    <ListToolbar
                        searchName="payment"
                        searchQuery={searchQuery}
                        className="border-b border-zinc-200 dark:border-zinc-800"
                        setSearchQuery={setSearchQuery}
                    >
                        <Filter name="All" value="all" onSelect={resetFilters} />
                        <FilterSelect
                            label="Payment status"
                            placeholder="Status"
                            options={["Received", "Pending", "Failed", "Refunded"]}
                            value={filters.status}
                            onChange={(value) => setFilter("status", value)}
                        />
                        <FilterSelect
                            label="Month"
                            placeholder="Month"
                            options={paymentMonths}
                            value={filters.month}
                            onChange={(value) => setFilter("month", value)}
                        />
                    </ListToolbar>

                    <div className="@container">
                        <div>
                            <div className="hidden grid-cols-[4.5rem_minmax(12rem,1fr)_7.5rem_6.5rem_6rem_5rem] items-center gap-3 bg-zinc-50/70 @3xl:grid dark:bg-zinc-800/40 px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                <span>Date</span>
                                <span>Client</span>
                                <span>Method</span>
                                <span>Status</span>
                                <span className="text-right">Amount</span>
                            </div>
                            {paginatedItems.length > 0 ? (
                                paginatedItems.map((payment) => (
                                    <PaymentRow key={payment.id} payment={payment} onAction={handlePaymentAction} />
                                ))
                            ) : (
                                <div className="border-t border-zinc-100 dark:border-zinc-800 px-6 py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
                                    No payments match your filters.
                                </div>
                            )}
                        </div>
                    </div>

                    <Pagination
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        totalPages={totalPages}
                        totalItems={filteredItems.length}
                        pageSize={limits}
                    />
                </Card>

                <div className="flex flex-col gap-6">

                    <NeedsAttention items={paymentsNeedingAttention} />

                    <Card className="p-5" aria-labelledby="mt-h">
                        <CardHeader id="mt-h" title="How clients pay" />
                        <ProgressList items={paymentMethods} />
                    </Card>

                    <ProgressCard
                        id="po-h"
                        title="Next payout"
                        linkLabel="Payout settings"
                        amount="$1,200"
                        description="Card payments land in your account ending 4821 on Thursday."
                        className="p-5"
                    />
                </div>
            </div>

            {isPaymentModalOpen && (
                <PaymentsModal
                    key={editingPayment?.id ?? "new"}
                    onClose={() => setIsPaymentModalOpen(false)}
                    payment={editingPayment}
                    onSavePayment={savePayment}
                />
            )}

            {selectedPayment && (
                <DetailsModal
                    title={`Payment from ${selectedPayment.client}`}
                    subtitle={selectedPayment.email}
                    items={[
                        { label: "Client", value: selectedPayment.client },
                        { label: "Invoice", value: selectedPayment.invoiceId },
                        { label: "Date", value: selectedPayment.dateLabel },
                        { label: "Method", value: selectedPayment.method === "card" ? "Card" : "Bank transfer" },
                        { label: "Status", value: selectedPayment.statusLabel },
                        { label: "Amount", value: selectedPayment.amountLabel },
                        { label: "Currency", value: selectedPayment.currency },
                    ]}
                    onClose={() => navigate("/payments")}
                />
            )}

            {/* An unknown or deleted payment id in the URL goes back to the list */}
            {itemId && !selectedPayment && <Navigate to="/payments" replace />}

            {refundingPayment && (
                <ConfirmDialog
                    title="Refund payment?"
                    description={`The ${refundingPayment.amountLabel} payment from ${refundingPayment.client} will be marked as refunded and will no longer count towards its invoice. This action cannot be undone.`}
                    confirmLabel="Refund payment"
                    onCancel={() => setRefundingPayment(null)}
                    onConfirm={() => {
                        refundPayment(refundingPayment);
                        setRefundingPayment(null);
                    }}
                />
            )}

            {deletingPayment && (
                <ConfirmDialog
                    title="Delete payment?"
                    description={`Are you sure you want to delete the ${deletingPayment.amountLabel} payment from ${deletingPayment.client}? This action cannot be undone.`}
                    confirmLabel="Delete payment"
                    onCancel={() => setDeletingPayment(null)}
                    onConfirm={() => {
                        deletePayment(deletingPayment);
                        setDeletingPayment(null);
                    }}
                />
            )}
        </>
    );
}
