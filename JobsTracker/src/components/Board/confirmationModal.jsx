import { FiAlertTriangle, FiX } from "react-icons/fi";

/**
 * ConfirmationModal Component - Reusable confirmation dialog
 * 
 * A generic modal for confirming destructive actions.
 * Currently used for:
 * - Deleting job applications
 * 
 * Props:
 * - isOpen: Whether the modal is visible
 * - onClose: Callback when user cancels
 * - onConfirm: Callback when user confirms action
 * - title: Custom modal title
 * - message: Custom confirmation message
 * 
 * SUGGESTION: Add different severity levels (danger/warning/info) with different colors
 * SUGGESTION: Support custom button text and actions
 * SUGGESTION: Add keyboard shortcut support (Escape to cancel, Enter to confirm)
 * SUGGESTION: Show confirmation count or additional details if needed
 */
export default function ConfirmationModal({
    isOpen,
    onClose,
    onConfirm,
    title = "Delete application?",
    message = "This action cannot be undone.",
}) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
            onClick={onClose}
            role="presentation"
        >
            <div
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-900/5"
                onClick={event => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirmation-modal-title"
                aria-describedby="confirmation-modal-message"
            >
                <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 ring-1 ring-inset ring-rose-600/10">
                        <FiAlertTriangle size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-4">
                            <h2 id="confirmation-modal-title" className="text-base font-semibold text-slate-900">
                                {title}
                            </h2>

                            <button
                                type="button"
                                onClick={onClose}
                                className="-mr-2 -mt-2 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                                aria-label="Close confirmation modal"
                            >
                                <FiX size={18} />
                            </button>
                        </div>

                        <p id="confirmation-modal-message" className="mt-1.5 text-sm leading-6 text-slate-600">
                            {message}
                        </p>
                    </div>
                </div>

                <div className="-mx-6 -mb-6 mt-6 flex justify-end gap-3 rounded-b-2xl border-t border-slate-100 bg-slate-50/60 px-6 py-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex h-10 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className="inline-flex h-10 items-center rounded-xl bg-rose-600 px-4 text-sm font-semibold text-white shadow-sm shadow-rose-600/20 transition hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/40"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
