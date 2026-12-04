import { useId } from "react";
import Modal from "./Modal";
import Button from "../UI/Button";

export default function DetailsModal({ title, subtitle, items = [], onClose }) {
    const titleId = useId();

    return (
        <Modal labelledBy={titleId} onClose={onClose} className="max-w-lg">
            <div className="flex items-start justify-between gap-4 border-b border-zinc-100 bg-white px-6 py-5 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="min-w-0">
                    <h2
                        id={titleId}
                        className="truncate text-xl font-bold tracking-tight text-zinc-900 dark:text-white"
                    >
                        {title}
                    </h2>
                    {subtitle && <p className="mt-1 text-sm leading-5 text-zinc-500 dark:text-zinc-400">{subtitle}</p>}
                </div>
                <button
                    type="button"
                    aria-label="Close details"
                    className="-mr-2 inline-flex h-9 w-9 shrink-0 items-center justify-center text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                    onClick={() => onClose?.()}
                >
                    <svg
                        aria-hidden="true"
                        className="h-5 w-5"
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

            <dl className="divide-y divide-zinc-100 px-6 dark:divide-zinc-800">
                {items.map((item) => (
                    <div key={item.label} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4 py-3 text-sm">
                        <dt className="text-zinc-500 dark:text-zinc-400">{item.label}</dt>
                        <dd className="break-words font-medium text-zinc-900 dark:text-white">{item.value ?? "—"}</dd>
                    </div>
                ))}
            </dl>

            <div className="flex justify-end border-t border-zinc-100 px-6 py-4 dark:border-zinc-800">
                <Button
                    name="Close"
                    variant="secondary"
                    icon={null}
                    type="button"
                    autoFocus
                    onClick={() => onClose?.()}
                />
            </div>
        </Modal>
    );
}
