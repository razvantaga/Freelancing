import { formatCurrency, formatDate, formatMonthYear, getInitials } from "../../utils/helpers";
import Button from "../UI/Button";
import Dots from "../UI/Dots";
import MetricTile from "../common/MetricTile";

export default function ClientDetails({ selectedClient }) {
    const statusClass =
        selectedClient.status === "active"
            ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
            : selectedClient.status === "lead"
              ? "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300"
              : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300";
    const address = [
        selectedClient.address.street,
        selectedClient.address.city,
        selectedClient.address.county,
        selectedClient.address.postalCode,
        selectedClient.address.country,
    ]
        .filter(Boolean)
        .join(", ");

    return (
        <aside
            className="h-fit overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs xl:sticky xl:top-6"
            aria-label={`${selectedClient.name} details`}
        >
            <div className="border-b border-zinc-100 dark:border-zinc-800 bg-gradient-to-br from-zinc-50 to-white dark:from-zinc-800/40 dark:to-zinc-900 px-5 py-5">
                <div className="flex items-center gap-3">
                    <span
                        className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${selectedClient.avatar} text-sm font-semibold text-white shadow-xs`}
                    >
                        {selectedClient.initials || getInitials(selectedClient.name)}
                    </span>
                    <div className="min-w-0 flex-1">
                        <h2 className="truncate text-sm font-semibold text-zinc-900 dark:text-white">
                            {selectedClient.name}
                        </h2>
                        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                            Client since {formatMonthYear(selectedClient.createdAt)}
                        </p>
                    </div>
                    <span className={`px-2.5 py-1 text-[10px] font-semibold capitalize ${statusClass}`}>
                        {selectedClient.status}
                    </span>
                </div>
            </div>

            <div className="p-5">
                <div className="space-y-2 border-b border-zinc-100 dark:border-zinc-800 pb-5 text-sm">
                    <span className="block font-medium text-zinc-800 dark:text-zinc-100">
                        {selectedClient.contact.name}
                        {selectedClient.contact.role ? `, ${selectedClient.contact.role}` : ""}
                    </span>
                    <a
                        className="block text-orange-600 dark:text-orange-400 hover:text-orange-500 dark:hover:text-orange-300"
                        href={`mailto:${selectedClient.contact.email}`}
                    >
                        {selectedClient.contact.email}
                    </a>
                    {selectedClient.contact.phone && (
                        <span className="block text-zinc-500 dark:text-zinc-400">{selectedClient.contact.phone}</span>
                    )}
                    {selectedClient.website && (
                        <span className="block truncate text-zinc-500 dark:text-zinc-400">
                            {selectedClient.website}
                        </span>
                    )}
                    <span className="block text-zinc-500 dark:text-zinc-400">{address || "No address provided"}</span>
                </div>

                <div className="grid grid-cols-3 gap-2 border-b border-zinc-100 dark:border-zinc-800 py-4">
                    <MetricTile label="Billed" value={selectedClient.billed} />
                    <MetricTile label="Owes you" value={selectedClient.owes} tone="rose" />
                    <MetricTile label="Average" value={selectedClient.average} />
                </div>

                <div className="border-b border-zinc-100 dark:border-zinc-800 py-4">
                    <h3 className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                        Payment history
                    </h3>
                    <div className="mt-3 flex items-center justify-between gap-3">
                        <Dots history={selectedClient.history} label={selectedClient.historyLabel} />
                        <span className="text-[10px] text-zinc-400 dark:text-zinc-500">Last 6</span>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                        {selectedClient.historyLabel}
                    </p>
                </div>

                <div className="border-b border-zinc-100 dark:border-zinc-800 py-4">
                    <h3 className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                        Recent invoices
                    </h3>
                    <div className="mt-2 divide-y divide-zinc-100 dark:divide-zinc-800">
                        {selectedClient.invoices.slice(0, 3).map((invoice) => {
                            const payment = selectedClient.payments.find((item) => item.invoiceId === invoice.id);
                            const status = payment ? "paid" : invoice.status;
                            const badgeClass =
                                status === "paid"
                                    ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                                    : status === "overdue"
                                      ? "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400"
                                      : "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300";
                            return (
                                <div key={invoice.id} className="flex items-center justify-between gap-3 py-3 text-xs">
                                    <div className="font-medium text-zinc-800 dark:text-zinc-100">
                                        {invoice.number}
                                        <small className="mt-1 block font-normal text-zinc-500 dark:text-zinc-400">
                                            {payment
                                                ? `Paid ${formatDate(payment.date)}`
                                                : `Due ${formatDate(invoice.dueDate)}`}
                                        </small>
                                    </div>
                                    <div className="flex items-center gap-2 font-medium tabular-nums text-zinc-800 dark:text-zinc-100">
                                        {formatCurrency(invoice.amount, 2)}
                                        <span
                                            className={`px-2 py-1 text-[10px] font-medium ${badgeClass}`}
                                        >
                                            {status}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="py-4">
                    <h3 className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                        <label htmlFor="notes">Notes</label>
                    </h3>
                    <textarea
                        id="notes"
                        defaultValue={selectedClient.notes}
                        className="mt-2 w-full resize-y border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/40 p-3 text-sm leading-5 text-zinc-700 dark:text-zinc-200 outline-none transition focus:border-orange-500 focus:bg-white dark:focus:bg-zinc-900 focus:ring-4 focus:ring-orange-500/10"
                    />
                </div>

                <div className="flex gap-2">
                    <Button
                        name="Email client"
                        variant="secondary"
                        icon={null}
                        className="h-10 flex-1 px-3 text-sm font-medium"
                        type="button"
                    />
                    <Button
                        name="New invoice"
                        icon={null}
                        className="h-10 flex-1 px-3 text-sm font-medium"
                        type="button"
                    />
                </div>
            </div>
        </aside>
    );
}
