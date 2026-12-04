import { useContext } from "react";
import ActivityContext from "../contexts/ActivityContext";

// Returns { entries, logActivity }; logActivity({ action, section, item, changes }) records who changed what, when and where
export default function useActivityLog() {
    const activityLog = useContext(ActivityContext);

    if (!activityLog) {
        throw new Error("useActivityLog must be used within an ActivityProvider");
    }

    return activityLog;
}
