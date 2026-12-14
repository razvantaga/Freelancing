import { useEffect, useRef, useState } from "react";
import NotificationsPanel from "./NotificationsPanel";
import { formatCurrency } from "../../utils/helpers";
import useData from "../../hooks/useData";

const notificationsLimit = 8;
const readStorageKey = "crm-read-notifications";

// Turns overdue invoices and received or failed payments into one list, newest first
function buildNotifications(clientsData, invoicesData, paymentsData) {
    const clientNames = new Map(clientsData.map((client) => [client.id, client.name]));
    const getClientName = (clientId) => clientNames.get(clientId) ?? "Unknown client";

    const overdueInvoices = invoicesData
        .filter((invoice) => invoice.status === "overdue")
        .map((invoice) => ({
            id: `overdue-${invoice.id}`,
            type: "overdue",
            title: `${invoice.number} is overdue`,
            message: `${getClientName(invoice.clientId)} owes ${formatCurrency(invoice.amount)}`,
            date: invoice.dueDate,
        }));

    const paymentUpdates = paymentsData
        .filter((payment) => payment.status === "received" || payment.status === "failed")
        .map((payment) => ({
            id: `${payment.status}-${payment.id}`,
            type: payment.status,
            title: payment.status === "received" ? "Payment received" : "Payment failed",
            message: `${formatCurrency(payment.amount)} from ${getClientName(payment.clientId)}`,
            date: payment.date,
        }));

    return [...overdueInvoices, ...paymentUpdates]
        .sort((first, second) => second.date.localeCompare(first.date))
        .slice(0, notificationsLimit);
}

// A missing or unreadable value means nothing has been read yet
function readReadIds() {
    try {
        const savedIds = JSON.parse(localStorage.getItem(readStorageKey));
        return Array.isArray(savedIds) ? savedIds : [];
    } catch (error) {
        console.warn("Read notifications could not be loaded, showing all as unread.", error);
        return [];
    }
}

function saveReadIds(readIds) {
    try {
        localStorage.setItem(readStorageKey, JSON.stringify(readIds));
    } catch (error) {
        console.warn("Read notifications could not be saved.", error);
    }
}

export default function Notifications() {
    const { clients, invoices, payments } = useData();
    const notifications = buildNotifications(clients, invoices, payments);
    const [isOpen, setIsOpen] = useState(false);
    const [readIds, setReadIds] = useState(readReadIds);
    const containerRef = useRef(null);

    // Read notifications are hidden, so only the unread ones reach the panel
    const unreadNotifications = notifications.filter((notification) => !readIds.includes(notification.id));
    const unreadCount = unreadNotifications.length;

    useEffect(() => {
        if (!isOpen) return undefined;

        const closeOnOutsideClick = (event) => {
            if (!containerRef.current?.contains(event.target)) setIsOpen(false);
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

    const updateReadIds = (nextReadIds) => {
        setReadIds(nextReadIds);
        saveReadIds(nextReadIds);
    };

    const markAsRead = (notificationId) => {
        if (!readIds.includes(notificationId)) updateReadIds([...readIds, notificationId]);
    };

    const markAllAsRead = () => {
        updateReadIds(notifications.map((notification) => notification.id));
    };

    return (
        <div ref={containerRef} className="relative">
            <button
                type="button"
                aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications"}
                aria-haspopup="true"
                aria-expanded={isOpen}
                className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                onClick={() => setIsOpen((open) => !open)}
            >
                <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
                </svg>
                {unreadCount > 0 && (
                    <span
                        aria-hidden="true"
                        className="absolute right-2 top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-600 px-1 text-[9px] font-bold text-white ring-2 ring-white dark:ring-zinc-900"
                    >
                        {unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <NotificationsPanel
                    notifications={unreadNotifications}
                    unreadCount={unreadCount}
                    onMarkAsRead={markAsRead}
                    onMarkAllAsRead={markAllAsRead}
                />
            )}
        </div>
    );
}
