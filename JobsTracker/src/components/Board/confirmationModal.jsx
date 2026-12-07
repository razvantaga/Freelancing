import { FiAlertTriangle } from "react-icons/fi";
import Modal from "../ui/Modal";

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
        <Modal
            onClose={onClose}
            title={title}
            describedBy="confirmation-modal-message"
            icon={
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-critical-bg text-critical">
                    <FiAlertTriangle size={15} />
                </span>
            }
            footer={
                <>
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
                </>
            }
        >
            <p id="confirmation-modal-message" className="px-4 py-4 text-[13px] leading-5 text-ink">
                {message}
            </p>
        </Modal>
    );
}
