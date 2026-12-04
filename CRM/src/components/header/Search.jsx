import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import SearchModal from "./SearchModal";

export default function Search() {
    const [isOpen, setisOpen] = useState(false);

    useEffect(() => {
        const handleKeyDown = (event) => {
            const isSearchShortcut = (event.ctrlKey || event.metaKey) && event.shiftKey && event.code === "KeyK";

            if (isSearchShortcut) {
                event.preventDefault();
                setisOpen((prev) => !prev);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <>
            <button
                type="button"
                aria-haspopup="dialog"
                className="flex h-11 w-80 cursor-pointer items-center gap-2 border border-zinc-200 bg-zinc-50 px-4 text-sm text-zinc-500 transition hover:border-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-500 md:inline-flex"
                onClick={() => setisOpen(true)}
            >
                <span className="flex-1 text-left">Search clients, invoices…</span>
                <kbd className="border border-zinc-200 px-2 py-0.5 text-[10px] font-bold text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                    Ctrl K
                </kbd>
                <span className="-mr-2 flex h-8 w-8 items-center justify-center text-zinc-900 dark:text-white">
                    <svg
                        aria-hidden="true"
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                    >
                        <circle cx="11" cy="11" r="7" />
                        <path d="m21 21-4.3-4.3" />
                    </svg>
                </span>
            </button>

            {/* Rendered in <body> so the overlay also covers the sidebar, which sits above the header */}
            {isOpen && createPortal(<SearchModal onClose={() => setisOpen(false)} />, document.body)}
        </>
    );
}