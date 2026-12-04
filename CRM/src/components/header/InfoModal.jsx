import { useId } from "react";
import Modal from "../common/Modal";
import Button from "../UI/Button";

// Demo address, same domain as the demo account in Sidebar and Settings
const supportEmail = "support@folio.com";

const shortcuts = [
    { keys: ["Ctrl", "Shift", "K"], label: "Open or close search" },
    { keys: ["Esc"], label: "Close any open window" },
];

export default function InfoModal({ onClose }) {
    const titleId = useId();
    const descriptionId = useId();

    return (
        <Modal labelledBy={titleId} describedBy={descriptionId} onClose={onClose} className="max-w-md p-6">
            <div className="flex items-start justify-between gap-4">
                <h2 id={titleId} className="text-xl font-bold text-zinc-900 dark:text-white">
                    Help and support
                </h2>
                <button
                    type="button"
                    aria-label="Close help"
                    className="-mr-2 -mt-2 inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-800 focus-visible:outline-2 focus-visible:outline-orange-600 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-white"
                    onClick={() => onClose?.()}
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
            </div>

            <p id={descriptionId} className="mt-2 text-sm leading-5 text-zinc-600 dark:text-zinc-300">
                Questions about invoices, clients or payments? Our support team replies by email within one business
                day.
            </p>

            <section aria-labelledby={`${titleId}-shortcuts`} className="mt-6">
                <h3
                    id={`${titleId}-shortcuts`}
                    className="text-xs font-bold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
                >
                    Keyboard shortcuts
                </h3>
                <ul className="mt-2 divide-y divide-zinc-100 dark:divide-zinc-800">
                    {shortcuts.map((shortcut) => (
                        <li key={shortcut.label} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                            <span className="text-zinc-700 dark:text-zinc-200">{shortcut.label}</span>
                            <span className="flex shrink-0 gap-1">
                                {shortcut.keys.map((key) => (
                                    <kbd
                                        key={key}
                                        className="border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-bold text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                                    >
                                        {key}
                                    </kbd>
                                ))}
                            </span>
                        </li>
                    ))}
                </ul>
            </section>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button name="Close" variant="secondary" icon={null} type="button" onClick={() => onClose?.()} />
                <a
                    href={`mailto:${supportEmail}`}
                    className="inline-flex h-10 items-center justify-center border border-zinc-900 bg-zinc-900 px-6 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:border-zinc-700 hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:border-zinc-200 dark:hover:bg-zinc-200"
                >
                    Email {supportEmail}
                </a>
            </div>
        </Modal>
    );
}
