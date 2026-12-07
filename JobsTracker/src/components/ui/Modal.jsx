import { useEffect, useId } from "react";
import { FiX } from "react-icons/fi";

const sizeClasses = {
    md: "max-w-md",
    lg: "max-w-2xl",
};

/**
 * Modal Component - Shared dialog shell used by every modal in the app
 *
 * Renders the overlay, the header (icon, title, badge, description, close button),
 * the content and an optional footer. Closes on overlay click and on Escape.
 *
 * Props:
 * - onClose: Callback when the modal should close
 * - title: Modal title (rendered in the h2)
 * - description: Optional text under the title
 * - icon: Optional element shown left of the title
 * - badge: Optional element shown next to the title
 * - footer: Optional actions row (buttons) shown under the content
 * - size: "md" (narrow) or "lg" (wide)
 * - describedBy: Optional id of the element that describes the dialog
 * - children: Modal content
 */
export default function Modal({ onClose, title, description, icon, badge, footer, size = "md", describedBy, children }) {
    const titleId = useId();
    const isLarge = size === "lg";
    const spacing = isLarge ? "px-5" : "px-4";

    const handleClose = () => {
        if (typeof onClose === "function") onClose();
    };

    useEffect(() => {
        if (typeof onClose !== "function") return;

        const handleKeyDown = event => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    return (
        <div className="overlay z-50 flex items-center justify-center p-4" onClick={handleClose} role="presentation">
            <div
                className={`modal ${sizeClasses[size] || sizeClasses.md}`}
                onClick={event => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                aria-describedby={describedBy}
            >
                <div className={`flex items-center justify-between gap-4 border-b border-line ${spacing} ${isLarge ? "py-3.5" : "py-3"}`}>
                    <div className="flex items-center gap-3">
                        {icon}

                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 id={titleId} className={`${isLarge ? "text-base" : "text-sm"} font-semibold text-ink`}>{title}</h2>
                                {badge}
                            </div>

                            {description && (<p className="mt-0.5 text-[13px] text-ink-subdued">{description}</p>)}
                        </div>
                    </div>

                    <button type="button" onClick={handleClose} className="btn-plain" aria-label="Close modal" ><FiX size={16} /></button>
                </div>

                {children}

                {footer && (
                    <div className={`flex items-center justify-end gap-2 border-t border-line ${spacing} py-3`}>
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
}
