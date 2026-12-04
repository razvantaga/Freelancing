import { useId } from "react";
import { formatDate } from "../../utils/helpers";

const typeStyles = {
    overdue: {
        iconClass: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400",
        icon: (
            <path d="M12 8v5m0 3h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
        ),
    },
    received: {
        iconClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
        icon: <path d="M20 6 9 17l-5-5" />,
    },
    failed: {
        iconClass: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400",
        icon: (
            <>
                <circle cx="12" cy="12" r="9" />
                <path d="m9 9 6 6m0-6-6 6" />
            </>
        ),
    },
};

// Dropdown under the bell; it only receives unread notifications, so reading one removes it from the list
export default function NotificationsPanel({ notifications, unreadCount, onMarkAsRead, onMarkAllAsRead }) {
    const titleId = useId();

    return (
        <section
            aria-labelledby={titleId}
            className="absolute right-0 top-full z-30 mt-2 w-[min(22rem,calc(100vw-2rem))] origin-top-right overflow-hidden border border-zinc-200 bg-white text-zinc-900 shadow-xl shadow-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
        >
            <div className="flex items-center justify-between gap-3 border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
                <h2 id={titleId} className="text-sm font-bold">
                    Notifications
                    {unreadCount > 0 && (
                        <span className="ml-2 bg-orange-50 px-2 py-0.5 text-xs font-bold text-orange-700 dark:bg-orange-500/10 dark:text-orange-300">
                            {unreadCount} new
                        </span>
                    )}
                </h2>
                {unreadCount > 0 && (
                    <button
                        type="button"
                        className="cursor-pointer text-xs font-bold text-orange-600 underline-offset-4 hover:text-orange-500 hover:underline focus-visible:outline-2 focus-visible:outline-orange-600 dark:text-orange-400 dark:hover:text-orange-300"
                        onClick={() => onMarkAllAsRead?.()}
                    >
                        Mark all as read
                    </button>
                )}
            </div>

            {notifications.length > 0 ? (
                <ul className="max-h-96 overflow-y-auto p-1.5">
                    {notifications.map((notification) => {
                        const { iconClass, icon } = typeStyles[notification.type];

                        return (
                            <li key={notification.id}>
                                <button
                                    type="button"
                                    aria-label={`Dismiss: ${notification.title}, ${notification.message}`}
                                    className="flex w-full cursor-pointer items-start gap-3 px-3 py-2.5 text-left transition hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-orange-600 dark:hover:bg-zinc-800"
                                    onClick={() => onMarkAsRead?.(notification.id)}
                                >
                                    <span
                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${iconClass}`}
                                    >
                                        <svg
                                            aria-hidden="true"
                                            className="h-4 w-4"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            {icon}
                                        </svg>
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate text-sm font-bold text-zinc-900 dark:text-white">
                                            {notification.title}
                                        </span>
                                        <span className="mt-0.5 block truncate text-xs text-zinc-500 dark:text-zinc-400">
                                            {notification.message}
                                        </span>
                                        <span className="mt-0.5 block text-[11px] text-zinc-400 dark:text-zinc-500">
                                            {formatDate(notification.date)}
                                        </span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <p className="px-4 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">You're all caught up.</p>
            )}
        </section>
    );
}
