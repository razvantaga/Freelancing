import { useEffect, useRef } from 'react';

// Centered admin dialog: closes on Escape, backdrop click or the close button.
// widthClassName sets the panel width (e.g. 'max-w-lg', 'max-w-6xl').
export default function Modal({
    id,
    isOpen,
    onClose,
    title,
    footer,
    widthClassName = 'max-w-lg',
    children,
}) {
    const dialogRef = useRef(null);
    const onCloseRef = useRef(onClose);

    // Keep the latest onClose without re-running the open/close effect.
    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    // While open: listen for Escape, lock page scroll and focus the dialog.
    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }

        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                onCloseRef.current();
            }
        }

        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        dialogRef.current?.focus();

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
            previousFocus?.focus?.();
        };
    }, [isOpen]);

    if (!isOpen) {
        return null;
    }

    const titleId = id + 'Title';

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-brand/50 p-4"
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                ref={dialogRef}
                className={
                    'flex max-h-full w-full flex-col bg-white text-brand outline-none ' +
                    widthClassName
                }
                id={id}
                tabIndex="-1"
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
            >
                <div className="flex items-center justify-between border-b border-brand/10 px-6 py-4">
                    <h2
                        className="font-display text-xl text-brand"
                        id={titleId}
                    >
                        {title}
                    </h2>
                    <button
                        type="button"
                        className="inline-flex items-center justify-center p-2 text-brand-muted transition-colors after:text-xl after:leading-none after:content-['×'] hover:bg-brand-light/60"
                        onClick={onClose}
                        aria-label="Close"
                    />
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto p-6">
                    {children}
                </div>

                {footer && (
                    <div className="flex justify-end gap-3 border-t border-brand/10 px-6 py-4">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
}
