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
            className="overlay z-50 flex items-center justify-center p-4"
            onClick={onClose}
            role="presentation"
        >
            <div
                className="modal max-w-md"
                onClick={event => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirmation-modal-title"
                aria-describedby="confirmation-modal-message"
            >
                <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
                    <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-critical-bg text-critical">
                            <FiAlertTriangle size={15} />
                        </span>
                        <h2 id="confirmation-modal-title" className="text-sm font-semibold text-ink">
                            {title}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="btn-plain"
                        aria-label="Close confirmation modal"
                    >
                        <FiX size={16} />
                    </button>
                </div>

                <p id="confirmation-modal-message" className="px-4 py-4 text-[13px] leading-5 text-ink">
                    {message}
                </p>

                <div className="flex justify-end gap-2 border-t border-line px-4 py-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="btn"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className="btn btn-critical"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
