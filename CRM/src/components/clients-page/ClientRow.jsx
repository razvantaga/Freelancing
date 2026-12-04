import Dots from "../UI/Dots";
import { getInitials } from "../../utils/helpers";

// Color of the "How they pay" text: late clients in red, quiet clients faded
function getTimingClass(client) {
    if (client.late) {
        return "text-rose-600 dark:text-rose-400";
    }
    if (client.quiet) {
        return "text-zinc-400 dark:text-zinc-500";
    }
    return "text-zinc-600 dark:text-zinc-300";
}

// One client in the Clients list; clicking the row selects it, the icons edit or delete it
// client: summary built by buildClientSummary; isSelected: true for the client shown in ClientDetails
export default function ClientRow({ client, isSelected, onSelect, onEdit, onDelete }) {
    const rowClass = isSelected
        ? "bg-orange-50/70 dark:bg-orange-500/10 before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-orange-600"
        : "bg-white dark:bg-zinc-900";
    const owesClass = client.owesAmount === 0 ? "text-zinc-400 dark:text-zinc-500" : "text-rose-600 dark:text-rose-400";

    return (
        <div
            className={`relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border-t border-zinc-100 dark:border-zinc-800 px-4 py-4 sm:px-5 @3xl:grid-cols-[minmax(13rem,1.5fr)_5rem_5.5rem_minmax(8rem,1fr)_8rem] @3xl:items-center transition hover:bg-zinc-50 dark:hover:bg-zinc-800 ${rowClass}`}
        >
            <button
                onClick={() => onSelect(client.id)}
                className="grid min-w-0 grid-cols-2 items-center gap-x-3 gap-y-2 text-left @3xl:col-span-4 @3xl:grid-cols-[minmax(13rem,1.5fr)_5rem_5.5rem_minmax(8rem,1fr)] @3xl:gap-3 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-orange-600"
                type="button"
                aria-pressed={isSelected}
            >
                <span className="col-span-2 flex min-w-0 items-center gap-3 @3xl:col-span-1">
                    <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${client.avatar} text-xs font-semibold text-white shadow-xs`}
                    >
                        {client.initials || getInitials(client.name)}
                    </span>
                    <span className="min-w-0">
                        <b className="block truncate text-sm font-semibold text-zinc-900 dark:text-white">
                            {client.name}
                        </b>
                        <small className="mt-0.5 block truncate text-xs text-zinc-500 dark:text-zinc-400">
                            {client.contact.name}
                        </small>
                    </span>
                </span>
                <span className="text-sm font-medium tabular-nums text-zinc-700 dark:text-zinc-200">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 @3xl:hidden">
                        Billed
                    </span>
                    {client.billed}
                </span>
                <span className={`text-sm font-semibold tabular-nums ${owesClass}`}>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 @3xl:hidden">
                        Owes you
                    </span>
                    {client.owes}
                </span>
                <span className="col-span-2 min-w-0 @3xl:col-span-1">
                    <span className={`block truncate text-xs font-medium ${getTimingClass(client)}`}>
                        {client.timing}
                    </span>
                    <span className="mt-2 block">
                        <Dots history={client.history} label={client.historyLabel} />
                    </span>
                </span>
            </button>
            <div className="flex items-center justify-end gap-2">
                <button
                    type="button"
                    className="cursor-pointer p-2 text-orange-600 hover:bg-orange-50 hover:text-orange-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 dark:text-orange-400 dark:hover:bg-orange-500/10 dark:hover:text-orange-300"
                    aria-label={`Edit ${client.name}`}
                    onClick={() => onEdit(client)}
                >
                    <svg
                        aria-hidden="true"
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
                    </svg>
                </button>
                <button
                    type="button"
                    className="cursor-pointer p-2 text-rose-600 hover:bg-rose-50 hover:text-rose-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:text-rose-400 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
                    aria-label={`Delete ${client.name}`}
                    onClick={() => onDelete(client)}
                >
                    <svg
                        aria-hidden="true"
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M3 6h18" />
                        <path d="M8 6V4h8v2" />
                        <path d="m19 6-1 14H6L5 6" />
                        <path d="M10 11v5M14 11v5" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
