import { formatCurrency } from "../../utils/helpers";
import InvoiceCard from "./InvoiceCard";

const currentYearMonth = new Date().toISOString().slice(0, 7);

export default function StatsRow({ invoices = [] }) {
    const outstandingInvoices = invoices.filter((invoice) => invoice.status !== "paid");
    const paidInvoicesCurrentMonth = invoices.filter(
        (invoice) => invoice.status === "paid" && invoice.issueDate.startsWith(currentYearMonth),
    );
    const overdueInvoices = invoices.filter((invoice) => invoice.status === "overdue");
    const pendingInvoices = invoices.filter((invoice) => invoice.status === "sent" || invoice.status === "pending");

    // What is still owed: the balance left after received payments, or the full amount when it is not known
    const outstandingAmount = outstandingInvoices.reduce((total, invoice) => total + (invoice.balance ?? invoice.amount), 0);
    const paidAmountCurrentMonth = paidInvoicesCurrentMonth.reduce((total, invoice) => total + invoice.amount, 0);
    const overdueAmount = overdueInvoices.reduce((total, invoice) => total + (invoice.balance ?? invoice.amount), 0);

    return (
        <section aria-label="Invoice statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <InvoiceCard
                label="Outstanding"
                icon={
                    <>
                        <path d="M12 8c-2.2 0-4 .9-4 2s1.8 2 4 2 4 .9 4 2-1.8 2-4 2m0-8V6m0 2v8m0 0v2" />
                        <circle cx="12" cy="12" r="9" />
                    </>
                }
                value={formatCurrency(outstandingAmount)}
                color="bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400"
                change={`${outstandingInvoices.length} invoices`}
                note="awaiting payment"
            />
            <InvoiceCard
                label="Paid this month"
                icon={
                    <>
                        <path d="m5 12 4 4L19 6" />
                        <circle cx="12" cy="12" r="9" />
                    </>
                }
                value={formatCurrency(paidAmountCurrentMonth)}
                color="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                change={`${paidInvoicesCurrentMonth.length} invoices`}
                note="paid this month"
            />
            <InvoiceCard
                label="Overdue"
                icon={
                    <>
                        <path d="M12 8v4m0 4h.01" />
                        <path d="M10.3 3.9 2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                    </>
                }
                value={formatCurrency(overdueAmount)}
                color="bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400"
                change={`${overdueInvoices.length} invoices`}
                note="need your attention"
            />
            <InvoiceCard
                label="Pending invoices"
                icon={
                    <>
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                        <path d="M14 2v6h6M8 13h8M8 17h5" />
                    </>
                }
                value={String(pendingInvoices.length)}
                color="bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400"
                change={`${pendingInvoices.length} invoices`}
                note="sent and awaiting payment"
            />
        </section>
    );
}
