import { useEffect } from "react";

// Shared modal shell: dark overlay, centered dialog and the Escape key to close
// labelledBy / describedBy: ids of the title and description inside the modal
// className: width and padding of the dialog box, e.g. "max-w-2xl" or "max-w-md p-6"
// role: "dialog" for forms and details, "alertdialog" for confirmations
export default function Modal({
    labelledBy,
    describedBy,
    onClose,
    className = "max-w-2xl",
    role = "dialog",
    children,
}) {
    useEffect(() => {
        const closeOnEscape = (event) => {
            if (event.key === "Escape") onClose?.();
        };

        document.addEventListener("keydown", closeOnEscape);
        return () => document.removeEventListener("keydown", closeOnEscape);
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
            <div
                role={role}
                aria-modal="true"
                aria-labelledby={labelledBy}
                aria-describedby={describedBy}
                className={`my-auto max-h-[calc(100dvh-2rem)] w-full overflow-y-auto border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900 ${className}`}
            >
                {children}
            </div>
        </div>
    );
}
