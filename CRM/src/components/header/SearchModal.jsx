import { useId, useState } from "react";
import Modal from "../common/Modal";
import { historyLimit } from "../../utils/sharedConstants";
import { saveHistory, readHistory } from "../../utils/helpers";
import { searchData } from "../../utils/searchData";
import clientsData from "../../lib/clients.json";
import invoicesData from "../../lib/invoices.json";
import paymentsData from "../../lib/payments.json";
import expensesData from "../../lib/expenses.json";

export default function SearchModal({ onClose, onSearch }) {
    const titleId = useId();
    const historyTitleId = useId();
    const [query, setQuery] = useState("");
    const [history, setHistory] = useState(readHistory);

    const results = searchData(query, {
        clients: clientsData,
        invoices: invoicesData,
        payments: paymentsData,
        expenses: expensesData,
    });


    const updateHistory = (nextHistory) => {
        setHistory(nextHistory);
        saveHistory(nextHistory);
    };

    const runSearch = (searchText) => {
        const trimmedQuery = searchText.trim();
        if (!trimmedQuery) return;

        const otherSearches = history.filter((search) => search.toLowerCase() !== trimmedQuery.toLowerCase());
        updateHistory([trimmedQuery, ...otherSearches].slice(0, historyLimit));
        setQuery(trimmedQuery);
        onSearch?.(trimmedQuery);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        runSearch(query);
    };

    const removeFromHistory = (searchToRemove) => {
        updateHistory(history.filter((search) => search !== searchToRemove));
    };

    return (
        <Modal labelledBy={titleId} onClose={onClose} className="max-w-xl">
            <h2 id={titleId} className="sr-only">
                Search
            </h2>

            <form
                role="search"
                className="flex items-center gap-3 border-b border-zinc-100 p-4 dark:border-zinc-800"
                onSubmit={handleSubmit}
            >
                <label className="relative block flex-1">
                    <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <circle cx="11" cy="11" r="7" />
                        <path d="m21 21-4.3-4.3" />
                    </svg>
                    <input
                        autoFocus
                        className="h-12 w-full border border-zinc-200 bg-white pl-11 pr-4 text-sm text-zinc-800 outline-none transition placeholder:text-zinc-400 focus:border-orange-600 focus:ring-4 focus:ring-orange-500/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                        type="search"
                        placeholder="Search clients, invoices…"
                        aria-label="Search clients, invoices and payments"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                </label>
                <button
                    type="button"
                    aria-label="Close search"
                    className="shrink-0 cursor-pointer border border-zinc-200 px-3 py-1.5 text-xs font-bold text-zinc-500 transition hover:border-zinc-800 hover:text-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:text-white"
                    onClick={() => onClose?.()}
                >
                    Esc
                </button>
            </form>

            <section aria-labelledby={titleId} className="p-4">
                {results.length > 0 ? (
                    <ul className="space-y-2">
                        {results.map((result) => (
                            <li key={`${result.type}-${result.id}`}>
                                <button
                                    type="button"
                                    className="flex w-full cursor-pointer items-center gap-3 px-3 py-2 text-left text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                    onClick={() => runSearch(result.title)}
                                >
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-xs font-bold text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200">
                                        {result.type.charAt(0).toUpperCase()}
                                    </span>
                                    <div className="flex min-w-0 flex-col">
                                        <span className="truncate">{result.title}</span>
                                        <span className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                                            {result.subtitle}
                                        </span>
                                    </div>
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="px-3 py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
                        No results found.
                    </p>
                )}
            </section>

            <section aria-labelledby={historyTitleId} className="p-4">
                <div className="flex items-center justify-between gap-3 px-3">
                    <h3
                        id={historyTitleId}
                        className="text-xs font-bold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
                    >
                        Recent searches
                    </h3>
                    {history.length > 0 && (
                        <button
                            type="button"
                            className="cursor-pointer text-xs font-bold text-orange-600 underline-offset-4 hover:text-orange-500 hover:underline dark:text-orange-400 dark:hover:text-orange-300"
                            onClick={() => updateHistory([])}
                        >
                            Clear all
                        </button>
                    )}
                </div>

                {history.length > 0 ? (
                    <ul className="mt-2">
                        {history.map((search) => (
                            <li
                                key={search}
                                className="flex items-center gap-1 transition hover:bg-zinc-100 dark:hover:bg-zinc-800"
                            >
                                <button
                                    type="button"
                                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 px-3 py-2.5 text-left text-sm font-medium text-zinc-700 focus-visible:outline-2 focus-visible:outline-orange-600 dark:text-zinc-200"
                                    onClick={() => runSearch(search)}
                                >
                                    <svg
                                        aria-hidden="true"
                                        className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-500"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    >
                                        <circle cx="12" cy="12" r="9" />
                                        <path d="M12 7v5l3 2" />
                                    </svg>
                                    <span className="truncate">{search}</span>
                                </button>
                                <button
                                    type="button"
                                    aria-label={`Remove ${search} from recent searches`}
                                    className="mr-1 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-zinc-400 transition hover:bg-zinc-200 hover:text-zinc-800 focus-visible:outline-2 focus-visible:outline-orange-600 dark:text-zinc-500 dark:hover:bg-zinc-700 dark:hover:text-white"
                                    onClick={() => removeFromHistory(search)}
                                >
                                    <svg
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    >
                                        <path d="M18 6 6 18M6 6l12 12" />
                                    </svg>
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="px-3 py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
                        No recent searches yet.
                    </p>
                )}
            </section>
        </Modal>
    );
}
