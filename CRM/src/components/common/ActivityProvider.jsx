import { useCallback, useEffect, useMemo, useState } from "react";
import ActivityContext from "../../contexts/ActivityContext";
import activityData from "../../lib/activity.json";

const activityStorageKey = "crm-activity-log";
// Oldest entries are dropped past this size so localStorage does not keep growing
const activityLimit = 200;
// There is no login yet, so every change is made by the demo account shown in the sidebar
const currentUser = "Alex Rivera";

// A missing or unreadable value starts an empty history
function readEntries() {
    try {
        const savedEntries = JSON.parse(localStorage.getItem(activityStorageKey));
        return Array.isArray(savedEntries) ? savedEntries : [];
    } catch (error) {
        console.warn("Activity history could not be read, starting with an empty list.", error);
        return [];
    }
}

function saveEntries(entries) {
    try {
        localStorage.setItem(activityStorageKey, JSON.stringify(entries));
    } catch (error) {
        console.warn("Activity history could not be saved.", error);
    }
}

export default function ActivityProvider({ children }) {
    const [entries, setEntries] = useState(readEntries);

    useEffect(() => {
        saveEntries(entries);
    }, [entries]);

    // action: "created" | "updated" | "deleted" | "issued" | "paid" | "cancelled"
    // section: tab name, e.g. "Invoices"; item: readable label, e.g. "INV-0145"
    // changes: optional [{ field, from, to }] for edits and status changes
    const logActivity = useCallback(({ action, section, item, changes = [] }) => {
        const entry = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            user: currentUser,
            action,
            section,
            item,
            changes,
            timestamp: new Date().toISOString(),
        };

        setEntries((currentEntries) => [entry, ...currentEntries].slice(0, activityLimit));
    }, []);

    // Demo entries from activity.json are shown under the logged ones but never saved to localStorage
    const value = useMemo(() => {
        const allEntries = [...entries, ...activityData].sort((first, second) =>
            second.timestamp.localeCompare(first.timestamp),
        );
        return { entries: allEntries, logActivity };
    }, [entries, logActivity]);

    return <ActivityContext.Provider value={value}>{children}</ActivityContext.Provider>;
}
