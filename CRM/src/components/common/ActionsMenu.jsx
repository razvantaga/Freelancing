import { useEffect, useRef, useState } from "react";

const actionDetails = {
    view: {
        label: (entity) => `View ${entity}`,
        icon: (
            <>
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
            </>
        ),
    },
    edit: {
        label: (entity) => `Edit ${entity}`,
        icon: (
            <>
                <path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z" />
            </>
        ),
    },
    issue: {
        label: (entity) => `Issue ${entity}`,
        icon: (
            <>
                <path d="m22 2-7 20-4-9-9-4 20-7Z" />
                <path d="M22 2 11 13" />
            </>
        ),
    },
    record_payment: {
        label: () => "Record payment",
        icon: (
            <>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 10h18m-14 5h4" />
            </>
        ),
    },
    mark_received: {
        label: () => "Mark as received",
        icon: (
            <>
                <path d="M20 6 9 17l-5-5" />
            </>
        ),
    },
    cancel: {
        label: (entity) => `Cancel ${entity}`,
        icon: (
            <>
                <circle cx="12" cy="12" r="9" />
                <path d="m9 9 6 6m0-6-6 6" />
            </>
        ),
    },
    refund: {
        label: (entity) => `Refund ${entity}`,
        icon: (
            <>
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
            </>
        ),
    },
    delete: {
        label: (entity) => `Delete ${entity}`,
        icon: (
            <>
                <path d="M3 6h18m-2 0-.9 14H5.9L5 6m4 0V4h6v2m-5 4v6m4-6v6" />
            </>
        ),
    },
};

export default function ActionsMenu({ actions, entity, item, itemLabel, onAction }) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);
    const accessibleItemLabel = itemLabel ?? entity;

    useEffect(() => {
        if (!isOpen) return undefined;

        const closeOnOutsideClick = (event) => {
            if (!menuRef.current?.contains(event.target)) setIsOpen(false);
        };
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setIsOpen(false);
        };

        document.addEventListener("pointerdown", closeOnOutsideClick);
        document.addEventListener("keydown", closeOnEscape);
        return () => {
            document.removeEventListener("pointerdown", closeOnOutsideClick);
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, [isOpen]);

    return (
        <div ref={menuRef} className="relative flex justify-end">
            <button
                type="button"
                aria-label={`Actions for ${accessibleItemLabel}`}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((open) => !open)}
                className="inline-flex h-9 w-9 items-center justify-center text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
                <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="5" cy="12" r="1.7" />
                    <circle cx="12" cy="12" r="1.7" />
                    <circle cx="19" cy="12" r="1.7" />
                </svg>
            </button>

            {isOpen && (
                <div
                    role="menu"
                    aria-label={`Actions for ${accessibleItemLabel}`}
                    className="absolute right-0 top-full z-30 mt-1 w-52 origin-top-right border border-zinc-200 bg-white p-1.5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
                >
                    {actions.map((action) => {
                        const { label, icon } = actionDetails[action];
                        const isDestructive = action === "delete" || action === "cancel" || action === "refund";

                        return (
                            <button
                                key={action}
                                type="button"
                                role="menuitem"
                                className={`flex w-full cursor-pointer items-center gap-3 px-3 py-2 text-left text-sm transition ${
                                    isDestructive
                                        ? "text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                                        : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                }`}
                                onClick={() => {
                                    setIsOpen(false);
                                    onAction(action, item);
                                }}
                            >
                                <svg
                                    aria-hidden="true"
                                    className="h-4 w-4 shrink-0"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    {icon}
                                </svg>
                                {label(entity)}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
