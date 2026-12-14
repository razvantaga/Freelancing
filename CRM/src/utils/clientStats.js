import { daysBetween, formatCurrency } from "./helpers";
import { today } from "./sharedConstants";

// How many of the latest invoices the history strip shows
const historyLength = 6;
// A client with no new invoice for longer than this is marked as quiet
const quietAfterDays = 90;

// Text for the "timing" column: what is late or due next, otherwise how the client usually pays
function getPaymentTiming(overdueInvoices, outstandingInvoices, averageDelay) {
    if (overdueInvoices.length) {
        const mostDaysLate = Math.max(
            ...overdueInvoices.map((invoice) => Math.max(0, daysBetween(invoice.dueDate, today))),
        );
        return `${mostDaysLate} days late`;
    }
    if (outstandingInvoices.length) {
        if (outstandingInvoices.some((invoice) => invoice.dueDate === today)) {
            return "Due today";
        }
        const daysUntilNextDue = Math.max(
            0,
            Math.min(...outstandingInvoices.map((invoice) => daysBetween(today, invoice.dueDate))),
        );
        return `Due in ${daysUntilNextDue} days`;
    }
    if (averageDelay === null) {
        return "No payment data";
    }
    if (averageDelay > 0) {
        return `Pays ${averageDelay} days late`;
    }
    if (averageDelay < 0) {
        return `Pays ${Math.abs(averageDelay)} days early`;
    }
    return "Pays on time";
}

// Short label for the average payment delay
function getAverageLabel(averageDelay) {
    if (averageDelay === null) {
        return "—";
    }
    if (averageDelay === 0) {
        return "On time";
    }
    const direction = averageDelay > 0 ? "late" : "early";
    return `${Math.abs(averageDelay)} days ${direction}`;
}

// Derives billing totals, payment timing and invoice history for one client
// client: one record from clients.json; invoices and payments: the full lists, filtered here by client id
export function buildClientSummary(client, invoices, payments) {
    const clientInvoices = invoices
        .filter((invoice) => invoice.clientId === client.id)
        .sort((a, b) => b.issueDate.localeCompare(a.issueDate));
    const clientPayments = payments.filter((payment) => payment.clientId === client.id);
    const totalBilled = clientInvoices.reduce((total, invoice) => total + invoice.amount, 0);

    const paymentFor = (invoice) =>
        clientPayments.find((payment) => payment.invoiceId === invoice.id && payment.status === "received");

    // A received payment only settles the invoice when nothing is left to pay;
    // invoices without a calculated balance keep the old rule (any received payment settles them)
    const isSettled = (invoice) =>
        invoice.status === "paid" || (Boolean(paymentFor(invoice)) && (invoice.balance ?? 0) === 0);

    const history = clientInvoices.slice(0, historyLength).map((invoice) => {
        const payment = paymentFor(invoice);
        if (isSettled(invoice)) {
            return payment && payment.date > invoice.dueDate ? "late" : "paid";
        }
        return invoice.status === "overdue" || invoice.dueDate < today ? "overdue" : "sent";
    });

    const outstandingInvoices = clientInvoices.filter((invoice) => !isSettled(invoice));

    const outstanding = outstandingInvoices.reduce((total, invoice) => total + (invoice.balance ?? invoice.amount), 0);
    const overdueInvoices = outstandingInvoices.filter(
        (invoice) => invoice.status === "overdue" || invoice.dueDate < today,
    );
    const latestInvoiceDate = clientInvoices[0]?.issueDate;

    const paymentDelays = clientInvoices
        .map((invoice) => {
            const payment = paymentFor(invoice);
            return payment ? daysBetween(invoice.dueDate, payment.date) : null;
        })
        .filter((days) => days !== null);
    const averageDelay = paymentDelays.length
        ? Math.round(paymentDelays.reduce((total, days) => total + days, 0) / paymentDelays.length)
        : null;

    const timing = getPaymentTiming(overdueInvoices, outstandingInvoices, averageDelay);

    const average = getAverageLabel(averageDelay);

    const quiet = latestInvoiceDate ? daysBetween(latestInvoiceDate, today) > quietAfterDays : false;

    const historyCounts = history.reduce((counts, status) => {
        counts[status] = (counts[status] ?? 0) + 1;
        return counts;
    }, {});

    const historyLabel = clientInvoices.length
        ? `${historyCounts.paid ?? 0} paid on time, ${historyCounts.late ?? 0} paid late, ${historyCounts.overdue ?? 0} overdue, ${historyCounts.sent ?? 0} sent`
        : "No invoices yet";

    return {
        ...client,
        invoices: clientInvoices,
        payments: clientPayments,
        billed: formatCurrency(totalBilled),
        owes: formatCurrency(outstanding),
        owesAmount: outstanding,
        timing,
        late: overdueInvoices.length > 0,
        quiet,
        history: [...history, ...Array(historyLength - history.length).fill("empty")],
        historyLabel,
        average,
        averageDelay,
    };
}
