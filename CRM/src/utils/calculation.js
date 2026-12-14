import { formatCurrency, isInMonth, isInYear, sumBy, toUtcDate } from "./helpers";
import { expenseCategories } from "./sharedConstants";

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const daysInWeek = 7;

const isReceived = (payment) => payment.status === "received";
const isBillable = (invoice) => invoice.status !== "draft" && invoice.status !== "cancelled";

// Share of a part in a total, as a number between 0 and 100
const toPercentage = (part, total) => (total > 0 ? (part / total) * 100 : 0);

// Money already received for one invoice
export function getReceivedAmount(invoice, payments) {
    const invoicePayments = payments.filter((payment) => payment.invoiceId === invoice.id && isReceived(payment));
    return sumBy(invoicePayments, "amount");
}

// Money still owed on one invoice, never below zero
export function getInvoiceBalance(invoice, payments) {
    // Rounded to cents so repeated partial payments do not leave a tiny floating point remainder
    return Math.max(roundMoney(invoice.amount - getReceivedAmount(invoice, payments)), 0);
}

// Status shown for an invoice: "paid" once received payments cover its total, "partially_paid" while only part is covered.
// It is calculated, not saved, so editing or deleting a payment updates it.
// Drafts, cancelled invoices and invoices saved as paid never change; an overdue invoice stays overdue until fully paid.
export function getInvoiceStatus(invoice, payments) {
    if (["draft", "cancelled", "paid"].includes(invoice.status)) return invoice.status;

    const balance = roundMoney(getInvoiceBalance(invoice, payments));
    if (invoice.amount > 0 && balance === 0) return "paid";
    if (balance < invoice.amount && invoice.status !== "overdue") return "partially_paid";
    return invoice.status;
}

const roundMoney = (value) => Math.round(value * 100) / 100;

// Totals of an invoice built from its lines; each line has its own discount and VAT, both in percent.
// lines: [{ quantity, unitPrice, discount, vatRate }] with numbers or numeric strings (straight from the form)
// returns { lines: [{ ...line, gross, discountAmount, net, vat, total }], subtotal, discount, vat, total }
export function getInvoiceTotals(lines = []) {
    const calculatedLines = lines.map((line) => {
        const gross = (Number(line.quantity) || 0) * (Number(line.unitPrice) || 0);
        const discount = gross * ((Number(line.discount) || 0) / 100);
        const net = gross - discount;
        const vat = net * ((Number(line.vatRate) || 0) / 100);

        return { ...line, gross, discountAmount: discount, net, vat, total: net + vat };
    });

    return {
        lines: calculatedLines,
        subtotal: roundMoney(sumBy(calculatedLines, "gross")),
        discount: roundMoney(sumBy(calculatedLines, "discountAmount")),
        vat: roundMoney(sumBy(calculatedLines, "vat")),
        total: roundMoney(sumBy(calculatedLines, "total")),
    };
}

// for BarChart component, we need to calculate the income received for each month of the year
// year: e.g. 2026; returns 12 items { month, paid, unpaid }
export function getIncomeReceived(invoices, payments, year) {
    return monthNames.map((month, monthIndex) => {
        // 1. Money actually received during this month
        const monthlyPayments = payments.filter(
            (payment) => isReceived(payment) && isInMonth(payment.date, year, monthIndex),
        );
        const paid = sumBy(monthlyPayments, "amount");

        // 2. Invoices issued during this month
        const monthlyInvoices = invoices.filter(
            (invoice) => isBillable(invoice) && isInMonth(invoice.issueDate, year, monthIndex),
        );

        // 3. What is still unpaid on those invoices
        const unpaid = monthlyInvoices.reduce((total, invoice) => total + getInvoiceBalance(invoice, payments), 0);

        return { month, paid, unpaid };
    });
}

// for ProgressList component, we need to calculate the income received by each client
// limit: how many clients get their own row, the rest are grouped as "other clients"
export function getIncomeByClient(clients, payments, year, limit = 5) {
    // 1. Income received from each client during the year
    const yearlyPayments = payments.filter((payment) => isReceived(payment) && isInYear(payment.date, year));

    // 2. Pair every client with their income, highest first
    const clientsWithIncome = clients
        .map((client) => ({
            label: client.name,
            amount: sumBy(
                yearlyPayments.filter((payment) => payment.clientId === client.id),
                "amount",
            ),
        }))
        .filter((client) => client.amount > 0)
        .sort((a, b) => b.amount - a.amount);

    // 3. Total income for the year
    const totalIncome = sumBy(clientsWithIncome, "amount");

    if (totalIncome === 0) {
        return [];
    }

    // 4. Keep the top clients and group everyone else into one row
    const items = clientsWithIncome.slice(0, limit);
    const otherClients = clientsWithIncome.slice(limit);

    if (otherClients.length > 0) {
        items.push({
            label: `${otherClients.length} other clients`,
            amount: sumBy(otherClients, "amount"),
        });
    }

    // 5. Values used by ProgressList; the largest client fills the whole bar
    const maxAmount = Math.max(...items.map((item) => item.amount));

    return items.map((item) => ({
        label: item.label,
        amount: item.amount,
        value: formatCurrency(item.amount),
        share: `${Math.round(toPercentage(item.amount, totalIncome))}%`,
        width: toPercentage(item.amount, maxAmount),
    }));
}

// for StackedBar and Legend components, we need to calculate the outstanding balance of invoices
// asOfDate: "YYYY-MM-DD" used to decide what is overdue or due this week
export function getOutstandingBalance(invoices, payments, asOfDate) {
    const today = toUtcDate(asOfDate);
    const weekLater = toUtcDate(asOfDate);
    weekLater.setUTCDate(weekLater.getUTCDate() + daysInWeek);

    // 1. Balance left on every billable invoice
    const outstandingInvoices = invoices.filter(isBillable).map((invoice) => ({ ...invoice, balance: getInvoiceBalance(invoice, payments) })).filter((invoice) => invoice.balance > 0);

    // 2. Split the invoices into three groups by due date
    const overdueInvoices = outstandingInvoices.filter((invoice) => toUtcDate(invoice.dueDate) < today);
    const dueThisWeekInvoices = outstandingInvoices.filter((invoice) => {
        const dueDate = toUtcDate(invoice.dueDate);
        return dueDate >= today && dueDate <= weekLater;
    });
    const dueLaterInvoices = outstandingInvoices.filter((invoice) => toUtcDate(invoice.dueDate) > weekLater);

    // 3. Total for each group
    const overdue = sumBy(overdueInvoices, "balance");
    const dueThisWeek = sumBy(dueThisWeekInvoices, "balance");
    const dueLater = sumBy(dueLaterInvoices, "balance");
    const totalOutstanding = overdue + dueThisWeek + dueLater;

    // 4. How many invoices and clients still owe money
    const unpaidInvoiceCount = outstandingInvoices.length;
    const clientCount = new Set(outstandingInvoices.map((invoice) => invoice.clientId)).size;

    // 5. Segments for StackedBar and Legend
    const segments = [
        { label: "overdue", amount: overdue, color: "bg-rose-500" },
        { label: "due this week", amount: dueThisWeek, color: "bg-amber-400" },
        { label: "due later", amount: dueLater, color: "bg-zinc-800 dark:bg-zinc-400" },
    ].map((segment) => ({
        ...segment,
        value: formatCurrency(segment.amount),
        width: toPercentage(segment.amount, totalOutstanding),
    }));

    return {
        totalOutstanding,
        overdue,
        dueThisWeek,
        dueLater,
        unpaidInvoiceCount,
        clientCount,
        segments,
    };
}

// for StackedBar and Legend components, we need to calculate the spending summary for the current month
// asOfDate: "YYYY-MM-DD"; its month is the one summarised
export function getSpendingSummary(expenses, payments, asOfDate) {
    const date = toUtcDate(asOfDate);
    const year = date.getUTCFullYear();
    const monthIndex = date.getUTCMonth();

    // 1. Expenses from the current month
    const monthlyExpenses = expenses.filter((expense) => isInMonth(expense.date, year, monthIndex));

    // 2. Total expenses
    const totalExpenses = sumBy(monthlyExpenses, "amount");

    // 3. Money actually received during the current month
    const monthlyPayments = payments.filter(
        (payment) => isReceived(payment) && isInMonth(payment.date, year, monthIndex),
    );
    const totalIncome = sumBy(monthlyPayments, "amount");

    // 4. Expenses as a percentage of income
    const spendingPercentage = Math.round(toPercentage(totalExpenses, totalIncome));

    // 5. What is left before tax
    const remainingBeforeTax = totalIncome - totalExpenses;

    // 6. One StackedBar segment per category that has spending this month
    const segments = expenseCategories
        .map((category) => ({
            label: category.label,
            color: category.color,
            amount: sumBy(
                monthlyExpenses.filter((expense) => expense.category === category.value),
                "amount",
            ),
        }))
        .filter((category) => category.amount > 0)
        .map((category) => ({
            ...category,
            value: formatCurrency(category.amount),
            width: toPercentage(category.amount, totalExpenses),
        }));

    return {
        totalExpenses,
        totalIncome,
        spendingPercentage,
        remainingBeforeTax,
        segments,
    };
}

// for tax progress card, we need to calculate the estimated tax and how much has been set aside
// profit: amount before tax; taxRate: e.g. 0.25 for 25%; setAside: amount already saved for tax
export function getTaxProgress(profit, taxRate, setAside) {
    // 1. Estimated tax; a loss means no tax
    const estimatedTax = Math.max(profit, 0) * taxRate;

    // 2. How much of the tax has been set aside, capped at 100%
    const progress = Math.min(toPercentage(setAside, estimatedTax), 100);

    // 3. How much still needs to be set aside
    const remaining = Math.max(estimatedTax - setAside, 0);

    return {
        estimatedTax,
        setAside,
        remaining,
        progress,
        progressLabel: `${formatCurrency(setAside)} of ${formatCurrency(estimatedTax)} set aside`,
        value: formatCurrency(setAside),
        remainingLabel: `${formatCurrency(remaining)} to go`,
    };
}

// for reports, we need to calculate the total income, total expenses and net income for a given year
export function getYearlyFinancialSummary(payments, expenses, year) {
    const totalIncome = payments
        .filter((payment) => {
            return (
                payment.status === "received" &&
                Number(payment.date.slice(0, 4)) === year
            );
        })
        .reduce((total, payment) => total + payment.amount, 0);

    const totalExpenses = expenses
        .filter((expense) => {
            return Number(expense.date.slice(0, 4)) === year;
        })
        .reduce((total, expense) => total + expense.amount, 0);

    const netIncome = totalIncome - totalExpenses;

    return {
        totalIncome,
        totalExpenses,
        netIncome,
    };
}