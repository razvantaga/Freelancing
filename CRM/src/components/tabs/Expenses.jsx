import TabTitle from "../common/TabTitle";
import Filter from "../UI/Filter";
import Pagination from "../UI/Pagination";
import Card from "../common/Card";
import CardHeader from "../common/CardHeader";
import SummaryCard from "../common/SummaryCard";
import Legend from "../common/Legend";
import ProgressCard from "../common/ProgressCard";
import StackedBar from "../common/StackedBar";
import ListToolbar from "../common/ListToolbar";
import FilterSelect from "../UI/FilterSelect";
import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import useData from "../../hooks/useData";
import ExpenseModal from "../expenses-page/ExpenseModal";
import useToast from "../../hooks/useToast";
import useActivityLog from "../../hooks/useActivityLog";
import { limits, missingLimits, today } from "../../utils/sharedConstants";
import ExpenseRow from "../expenses-page/ExpenseRow";
import DetailsModal from "../common/DetailsModal";
import ConfirmDialog from "../common/ConfirmDialog";
import useListFilters from "../../hooks/useListFilters";
import { formatCurrency, formatDate, getChangedFields, getMonthName, getNextId, updateById } from "../../utils/helpers";
import { getSpendingSummary, getTaxProgress } from "../../utils/calculation";
import MissingReceiptsCard from "../expenses-page/MissingReceiptsCard";

const initialFilters = { receipt: "", month: "" };

const matchesExpense = (expense, normalizedQuery, filters) => {
    const matchesSearch = [expense.date, expense.dateLabel, expense.service, expense.description, expense.receipt].some(
        (value) => value.toLowerCase().includes(normalizedQuery),
    );

    return (
        (!filters.receipt || expense.receipt === filters.receipt) &&
        (!filters.month || expense.month === filters.month) &&
        matchesSearch
    );
};

export default function Expenses({ activeTab, subtitle, name }) {
    const showToast = useToast();
    const { logActivity } = useActivityLog();
    const { payments, expenses: expensesRecords, setExpenses: setExpensesRecords } = useData();
    const [seeAllMissing, setSeeAllMissing] = useState(false);
    const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
    const [editingExpenseId, setEditingExpenseId] = useState(null);
    // The expense shown in the details modal comes from the URL: /expenses/:itemId
    const { itemId } = useParams();
    const navigate = useNavigate();
    const [deletingExpense, setDeletingExpense] = useState(null);

    const spendingSummary = getSpendingSummary(expensesRecords, payments, today);

    const editingExpense = expensesRecords.find((expense) => expense.id === editingExpenseId) ?? null;

    const openAddExpenseModal = () => {
        setEditingExpenseId(null);
        setIsExpenseModalOpen(true);
    };

    const missingReceiptsData = expensesRecords
        .filter((item) => item.receipt === "missing")
        .slice(0, seeAllMissing ? undefined : missingLimits);

    const expenses = expensesRecords.map((expense) => ({
        ...expense,
        dateLabel: formatDate(expense.date),
        month: getMonthName(expense.date),
        amountLabel: formatCurrency(expense.amount),
    }));

    const expenseMonths = [...new Set(expenses.map((expense) => expense.month))];
    const selectedExpense = expenses.find((expense) => expense.id === itemId) ?? null;

    const {
        searchQuery,
        setSearchQuery,
        filters,
        setFilter,
        resetFilters,
        currentPage,
        setCurrentPage,
        paginatedItems,
        totalPages,
    } = useListFilters(expenses, { initialFilters, matchesItem: matchesExpense });

    const showAllMissingReceipts = () => {
        setSeeAllMissing(true);
    };

    const handleExpenseAction = (action, expense) => {
        switch (action) {
            case "view":
                navigate(`/expenses/${expense.id}`);
                break;

            case "edit":
                setEditingExpenseId(expense.id);
                setIsExpenseModalOpen(true);
                break;

            case "delete":
                setDeletingExpense(expense);
                break;

            default:
                break;
        }
    };

    const deleteExpense = (expense) => {
        setExpensesRecords((currentExpenses) =>
            currentExpenses.filter((currentExpense) => currentExpense.id !== expense.id),
        );
        showToast(`Expense ${expense.service} deleted.`);
        logActivity({ action: "deleted", section: "Expenses", item: expense.service });
    };

    const saveExpense = (values) => {
        const expenseFields = {
            date: values.date,
            service: values.service,
            category: values.category,
            description: values.description,
            amount: Number(values.amount),
            currency: values.currency,
        };

        if (editingExpense) {
            setExpensesRecords((currentExpenses) => updateById(currentExpenses, editingExpense.id, expenseFields));
            setIsExpenseModalOpen(false);
            setEditingExpenseId(null);
            showToast("Expense updated successfully.");
            logActivity({
                action: "updated",
                section: "Expenses",
                item: expenseFields.service,
                changes: getChangedFields(editingExpense, expenseFields),
            });
            return;
        }

        setExpensesRecords((currentExpenses) => [
            ...currentExpenses,
            {
                id: getNextId(currentExpenses, "expense", 3),
                ...expenseFields,
                receipt: "missing",
            },
        ]);
        resetFilters();
        setIsExpenseModalOpen(false);
        showToast("Expense recorded successfully.");
        logActivity({ action: "created", section: "Expenses", item: expenseFields.service });
    };

    const taxRate = 0.25;
    const monthlySetAside = 800;
    const monthlyProfit = spendingSummary.remainingBeforeTax;

    const taxProgress = getTaxProgress(monthlyProfit, taxRate, monthlySetAside);
    const taxProgressDisplay = {
        label: taxProgress.progressLabel,
        percentage: taxProgress.progress,
        value: formatCurrency(taxProgress.setAside),
        valueLabel: "set aside",
        remaining: taxProgress.remainingLabel,
    };
    return (
        <>
            <TabTitle activeTab={activeTab} subtitle={subtitle} name={name} onClick={openAddExpenseModal} />

            <SummaryCard
                id="lead-h"
                label="Spending summary"
                title={
                    <>
                        You’ve spent {formatCurrency(spendingSummary.totalExpenses)} this month,{" "}
                        {spendingSummary.spendingPercentage}% of what came in.
                    </>
                }
                subtitle={`That leaves ${formatCurrency(spendingSummary.remainingBeforeTax)} before tax.`}
                className="mb-6"
            >
                <StackedBar
                    label={spendingSummary.segments.map((segment) => `${segment.label} ${segment.value}`).join(", ")}
                    segments={spendingSummary.segments}
                />

                <Legend className="mt-4 gap-y-2 text-zinc-600 dark:text-zinc-300" items={spendingSummary.segments} />
            </SummaryCard>

            <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_20rem] items-start">
                <Card className="min-w-0 overflow-hidden" aria-label="Expense list">
                    <ListToolbar
                        searchName="expense"
                        searchQuery={searchQuery}
                        className="border-b border-zinc-200 dark:border-zinc-800"
                        setSearchQuery={setSearchQuery}
                    >
                        <Filter name="All" onSelect={resetFilters} />
                        <FilterSelect
                            label="Receipt"
                            placeholder="Receipt"
                            options={["attached", "missing"]}
                            value={filters.receipt}
                            onChange={(value) => setFilter("receipt", value)}
                        />
                        <FilterSelect
                            label="Month"
                            placeholder="Month"
                            options={expenseMonths}
                            value={filters.month}
                            onChange={(value) => setFilter("month", value)}
                        />
                    </ListToolbar>

                    <div className="@container">
                        <div>
                            <div className="hidden grid-cols-[4.5rem_minmax(12rem,1fr)_7rem_7rem_5.5rem_5rem] items-center gap-3 bg-zinc-50/70 @3xl:grid dark:bg-zinc-800/40 px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                <span>Date</span>
                                <span>Expense</span>
                                <span>Category</span>
                                <span>Receipt</span>
                                <span className="text-right">Amount</span>
                            </div>

                            {paginatedItems.map((expense, index) => (
                                <ExpenseRow
                                    key={`${expense.service}-${index}`}
                                    expense={expense}
                                    onAction={handleExpenseAction}
                                />
                            ))}
                        </div>
                    </div>

                    <Pagination
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        totalPages={totalPages}
                        totalItems={expenses.length}
                        pageSize={limits}
                    />
                </Card>

                <div className="flex flex-col gap-6">
                    <MissingReceiptsCard items={missingReceiptsData} showAllMissingReceipts={showAllMissingReceipts} />

                    <ProgressCard
                        id="tx-h"
                        title="Set aside for tax"
                        linkLabel="Change rate"
                        amount={formatCurrency(taxProgress.estimatedTax)}
                        description={`${taxRate * 100}% of this month’s ${formatCurrency(monthlyProfit)} profit.`}
                        progress={taxProgressDisplay}
                        className="p-5"
                    />
                </div>
            </div>

            {isExpenseModalOpen && (
                <ExpenseModal
                    key={editingExpense?.id ?? "new"}
                    onClose={() => setIsExpenseModalOpen(false)}
                    expense={editingExpense}
                    onSaveExpense={saveExpense}
                />
            )}

            {selectedExpense && (
                <DetailsModal
                    title={selectedExpense.service}
                    subtitle={selectedExpense.description}
                    items={[
                        { label: "Date", value: selectedExpense.dateLabel },
                        { label: "Category", value: selectedExpense.category },
                        { label: "Description", value: selectedExpense.description },
                        { label: "Receipt", value: selectedExpense.receipt },
                        { label: "Amount", value: selectedExpense.amountLabel },
                        { label: "Currency", value: selectedExpense.currency },
                    ]}
                    onClose={() => navigate("/expenses")}
                />
            )}

            {/* An unknown or deleted expense id in the URL goes back to the list */}
            {itemId && !selectedExpense && <Navigate to="/expenses" replace />}

            {deletingExpense && (
                <ConfirmDialog
                    title="Delete expense?"
                    description={`Are you sure you want to delete ${deletingExpense.service}? This action cannot be undone.`}
                    confirmLabel="Delete expense"
                    onCancel={() => setDeletingExpense(null)}
                    onConfirm={() => {
                        deleteExpense(deletingExpense);
                        setDeletingExpense(null);
                    }}
                />
            )}
        </>
    );
}
