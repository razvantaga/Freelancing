import { historyStorageKey } from "./sharedConstants";

export function getInitials(text) {
    return text
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => word[0].toUpperCase())
        .join("");
}

export const formatCurrency = (amount, maximumFractionDigits = 0) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits,
    }).format(amount);

export const formatDate = (date) =>
    new Intl.DateTimeFormat("en", { day: "numeric", month: "short" }).format(new Date(`${date}T00:00:00`));

export const formatMonthYear = (date) =>
    new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(new Date(`${date}T00:00:00`));

export const getMonthName = (date) =>
    new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" }).format(toUtcDate(date));

// Builds the next sequential id, e.g. "invoice-0007", from existing records
export const getNextId = (records, prefix, digits) => {
    const pattern = new RegExp(`^${prefix}-(\\d+)$`);
    const highestId = records.reduce((highest, record) => {
        const match = record.id.match(pattern);
        return match ? Math.max(highest, Number(match[1])) : highest;
    }, 0);
    return `${prefix}-${String(highestId + 1).padStart(digits, "0")}`;
};

export const updateById = (records, id, changes) =>
    records.map((record) => (record.id === id ? { ...record, ...changes } : record));

export const daysBetween = (start, end) =>
    Math.round((Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / 86400000);

export const isValidDate = (value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

// Turns a "YYYY-MM-DD" string into a Date at midnight UTC, so the day never shifts with the time zone
export const toUtcDate = (date) => new Date(`${date}T00:00:00Z`);

// monthIndex is zero based: 0 = January, 11 = December
export const isInMonth = (date, year, monthIndex) => {
    const utcDate = toUtcDate(date);
    return utcDate.getUTCFullYear() === year && utcDate.getUTCMonth() === monthIndex;
};

export const isInYear = (date, year) => toUtcDate(date).getUTCFullYear() === year;

// Adds up one numeric field across a list, e.g. sumBy(payments, "amount")
export const sumBy = (items, field) => items.reduce((total, item) => total + item[field], 0);

export function getTodayDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}
// Text for a form submit button while adding or editing, e.g. getSubmitLabel(false, false, "invoice") -> "Add invoice"
export const getSubmitLabel = (isSubmitting, isEditing, itemName) => {
    if (isSubmitting) {
        return isEditing ? "Saving..." : "Adding...";
    }
    return isEditing ? "Save changes" : `Add ${itemName}`;
};

// Reads the saved searches; a missing or unreadable value starts an empty history
export function readHistory() {
    try {
        const savedHistory = JSON.parse(localStorage.getItem(historyStorageKey));
        return Array.isArray(savedHistory) ? savedHistory : [];
    } catch (error) {
        console.warn("Recent searches could not be read, starting with an empty list.", error);
        return [];
    }
}

export function saveHistory(history) {
    try {
        localStorage.setItem(historyStorageKey, JSON.stringify(history));
    } catch (error) {
        console.warn("Recent searches could not be saved.", error);
    }
}

// Lists the fields of `next` whose value differs from `previous`, for the activity history.
// Nested objects (e.g. address) are compared field by field as "address.city".
export function getChangedFields(previous, next, prefix = "") {
    return Object.entries(next).flatMap(([key, nextValue]) => {
        const field = prefix ? `${prefix}.${key}` : key;
        const previousValue = previous?.[key];

        if (nextValue && typeof nextValue === "object" && !Array.isArray(nextValue)) {
            return getChangedFields(previousValue, nextValue, field);
        }

        const from = previousValue ?? "";
        const to = nextValue ?? "";
        return String(from) === String(to) ? [] : [{ field, from, to }];
    });
}
