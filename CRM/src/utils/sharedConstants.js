import { getTodayDate } from "./helpers";

// Today's date as "YYYY-MM-DD" in the user's local time zone
export const today = getTodayDate();
export const limits = 9;

// Year shown on the Dashboard and Reports charts
export const reportYear = 2026;

export const missingLimits = 5;

export const historyLimit = 5;

export const historyStorageKey = "crm-search-history";

export const statusLabels = {
    draft: "Draft",
    paid: "Paid",
    sent: "Sent",
    partially_paid: "Partially paid",
    overdue: "Overdue",
    cancelled: "Cancelled",
    missing: "Missing",
};

export const invoiceActions = {
    draft: ["view", "edit", "issue", "delete"],
    sent: ["view", "record_payment", "cancel"],
    partially_paid: ["view", "record_payment", "cancel"],
    overdue: ["view", "record_payment", "cancel"],
    paid: ["view"],
    cancelled: ["view"],
};

export const paymentActions = {
    pending: ["view", "edit", "mark_received", "delete"],
    received: ["view", "refund"],
    failed: ["view"],
    refunded: ["view"],
};

export const statusLabelsPayments = {
    received: "Received",
    pending: "Pending",
    failed: "Failed",
    refunded: "Refunded",
};

export const statusStyles = {
    Draft: "bg-zinc-100 dark:bg-zinc-500/10 text-zinc-600 dark:text-zinc-300 ring-zinc-600/20 dark:ring-zinc-500/30",
    Pending: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 ring-amber-600/20 dark:ring-amber-500/30",
    Sent: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 ring-amber-600/20 dark:ring-amber-500/30",
    "Partially paid": "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300 ring-sky-600/20 dark:ring-sky-500/30",
    Paid: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 ring-emerald-600/20 dark:ring-emerald-500/30",
    Overdue: "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 ring-rose-600/20 dark:ring-rose-500/30",
    Cancelled: "bg-zinc-100 dark:bg-zinc-500/10 text-zinc-600 dark:text-zinc-300 ring-zinc-600/20 dark:ring-zinc-500/30",
};

export const expenseCategories = [
    { value: "equipment", label: "Equipment", color: "bg-orange-600" },
    { value: "software", label: "Software", color: "bg-zinc-800 dark:bg-zinc-300" },
    { value: "travel", label: "Travel", color: "bg-amber-400" },
    { value: "coworking", label: "Coworking", color: "bg-teal-500" },
    { value: "other", label: "Other", color: "bg-zinc-400" },
];
