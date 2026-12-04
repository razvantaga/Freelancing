import { createPortal } from "react-dom";
import InfoModal from "./InfoModal";
import { useState } from "react";

export default function Info() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="flex items-center gap-2">
                <button
                    aria-label="Help and support"
                    className="hidden h-10 w-10 items-center justify-center text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white sm:inline-flex"
                    onClick={() => setIsOpen((prev) => !prev)}
                >
                    <svg
                        aria-hidden="true"
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                    >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M9.6 9a2.5 2.5 0 1 1 4.2 1.8c-1.1 1-1.8 1.3-1.8 2.7M12 17h.01" />
                    </svg>
                </button>
            </div>

            {isOpen && createPortal(<InfoModal onClose={() => setIsOpen(false)} />, document.body)}
        </>
    );
}
