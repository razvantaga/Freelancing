import { useCallback, useEffect, useState } from "react";
import ToastContext from "../../contexts/ToastContext";

export default function ToastProvider({ children }) {
    const [toast, setToast] = useState(null);
    const showToast = useCallback((message) => {
        setToast({ id: Date.now(), message });
    }, []);

    useEffect(() => {
        if (!toast) return undefined;

        const timeoutId = window.setTimeout(() => setToast(null), 3500);
        return () => window.clearTimeout(timeoutId);
    }, [toast]);

    return (
        <ToastContext.Provider value={showToast}>
            {children}
            {toast && (
                <div
                    className="fixed right-4 top-4 z-[60] flex max-w-sm items-center gap-3 border border-emerald-200 bg-white px-4 py-3 text-sm font-medium text-zinc-800 shadow-lg dark:border-emerald-900 dark:bg-zinc-900 dark:text-zinc-100"
                    key={toast.id}
                    role="status"
                    aria-live="polite"
                >
                    <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400"
                        aria-hidden="true"
                    >
                        ✓
                    </span>
                    <span>{toast.message}</span>
                    <button
                        type="button"
                        className="ml-2 rounded p-1 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700 focus-visible:outline-2 focus-visible:outline-orange-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                        aria-label="Dismiss notification"
                        onClick={() => setToast(null)}
                    >
                        ×
                    </button>
                </div>
            )}
        </ToastContext.Provider>
    );
}
