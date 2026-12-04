import PageHeader from "../common/PageHeader";
import Card from "../common/Card";
import ListToolbar from "../common/ListToolbar";
import Filter from "../UI/Filter";
import Pagination from "../UI/Pagination";
import useListFilters from "../../hooks/useListFilters";
import useActivityLog from "../../hooks/useActivityLog";
import { getInitials } from "../../utils/helpers";

const sections = ["Invoices", "Clients", "Payments", "Expenses"];

// Noun used in the sentence "Alex Rivera updated invoice INV-0145"
const sectionNouns = {
    Invoices: "invoice",
    Clients: "client",
    Payments: "payment",
    Expenses: "expense",
};

const actionStyles = {
    created: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
    updated: "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300",
    deleted: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400",
    issued: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-400",
    paid: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
    cancelled: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300",
};

const initialFilters = { section: "all" };

const matchesEntry = (entry, normalizedQuery, filters) => {
    const matchesSearch = [entry.user, entry.action, entry.section, entry.item].some((value) =>
        value.toLowerCase().includes(normalizedQuery),
    );

    return (filters.section === "all" || entry.section === filters.section) && matchesSearch;
};

const formatTimestamp = (timestamp) =>
    new Intl.DateTimeFormat("en", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(timestamp));

// Empty values are shown as a label instead of a blank space
const formatChangeValue = (value) =>
    value === "" ? <em className="font-normal text-zinc-400 dark:text-zinc-500">empty</em> : String(value);

export default function History() {
    const { entries } = useActivityLog();
    const {
        setSearchQuery,
        setFilter,
        currentPage,
        setCurrentPage,
        filteredItems,
        paginatedItems,
        totalPages,
        pageSize,
    } = useListFilters(entries, { initialFilters, matchesItem: matchesEntry });

    const setSection = (value) => setFilter("section", value);

    return (
        <>
            <PageHeader title="History" subtitle="Who changed what, when and where in your workspace" />

            <ListToolbar
                searchName="history"
                setSearchQuery={setSearchQuery}
                filtersLabel="Filter history by section"
                className="mb-5 border border-zinc-200 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
            >
                <Filter name="All" value="all" onSelect={setSection} />
                {sections.map((section) => (
                    <Filter key={section} name={section} onSelect={setSection} />
                ))}
            </ListToolbar>

            <Card className="min-w-0 overflow-hidden" aria-label="Activity history">
                {paginatedItems.length > 0 ? (
                    <ol>
                        {paginatedItems.map((entry) => (
                            <li
                                key={entry.id}
                                className="flex gap-4 border-t border-zinc-100 px-4 py-4 first:border-t-0 sm:px-5 dark:border-zinc-800"
                            >
                                <span
                                    aria-hidden="true"
                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white"
                                >
                                    {getInitials(entry.user)}
                                </span>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                                        <p className="text-sm text-zinc-700 dark:text-zinc-200">
                                            <b className="font-bold text-zinc-900 dark:text-white">{entry.user}</b>{" "}
                                            {entry.action} {sectionNouns[entry.section] ?? "item"}{" "}
                                            <b className="font-bold text-zinc-900 dark:text-white">{entry.item}</b>
                                        </p>
                                        <time
                                            dateTime={entry.timestamp}
                                            className="shrink-0 text-xs text-zinc-500 dark:text-zinc-400"
                                        >
                                            {formatTimestamp(entry.timestamp)}
                                        </time>
                                    </div>

                                    <div className="mt-2 flex flex-wrap items-center gap-2">
                                        <span
                                            className={`px-2.5 py-1 text-xs font-medium capitalize ${actionStyles[entry.action] ?? actionStyles.cancelled}`}
                                        >
                                            {entry.action}
                                        </span>
                                        <span className="border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-300">
                                            {entry.section}
                                        </span>
                                    </div>

                                    {entry.changes.length > 0 && (
                                        <ul className="mt-3 space-y-1 bg-zinc-50 px-3 py-2 text-xs dark:bg-zinc-800/50">
                                            {entry.changes.map((change) => (
                                                <li key={change.field} className="flex flex-wrap gap-x-2 gap-y-0.5">
                                                    <span className="font-bold text-zinc-600 dark:text-zinc-300">
                                                        {change.field}
                                                    </span>
                                                    <span className="text-zinc-500 line-through dark:text-zinc-400">
                                                        {formatChangeValue(change.from)}
                                                    </span>
                                                    <span aria-hidden="true" className="text-zinc-400">
                                                        →
                                                    </span>
                                                    <span className="sr-only">changed to</span>
                                                    <span className="font-medium text-zinc-900 dark:text-white">
                                                        {formatChangeValue(change.to)}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ol>
                ) : (
                    <p className="px-5 py-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
                        {entries.length > 0
                            ? "No changes match your search."
                            : "No changes yet. Edits to invoices, clients, payments and expenses will show up here."}
                    </p>
                )}

                <Pagination
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    totalPages={totalPages}
                    totalItems={filteredItems.length}
                    pageSize={pageSize}
                />
            </Card>
        </>
    );
}
