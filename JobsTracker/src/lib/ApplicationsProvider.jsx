import { useCallback, useEffect, useRef, useState } from "react";
import { ApplicationsContext } from "./ApplicationsContext";
import { getApplications, saveApplications } from "./storage";
import defaultApplications from "./applications.json";

function getInitialApplications() {
    return getApplications() || defaultApplications;
}

/**
 * Single source of truth for job applications.
 * Loads them from localStorage (or the default data), saves every change
 * and keeps the previous list so the last change can be undone.
 */
export function ApplicationsProvider({ children }) {
    const [jobApplications, setJobApplicationsState] = useState(getInitialApplications);
    const applicationsRef = useRef(jobApplications);
    const previousApplicationsRef = useRef(null);
    const [canUndo, setCanUndo] = useState(false);

    const setJobApplications = useCallback((update) => {
        const currentApplications = applicationsRef.current;
        const nextApplications = typeof update === "function"
            ? update(currentApplications)
            : update;

        if (nextApplications === currentApplications) {
            return;
        }

        previousApplicationsRef.current = currentApplications;
        applicationsRef.current = nextApplications;
        setJobApplicationsState(nextApplications);
        setCanUndo(true);
    }, []);

    const undoLastOperation = useCallback(() => {
        const previousApplications = previousApplicationsRef.current;
        if (!previousApplications) return;

        applicationsRef.current = previousApplications;
        previousApplicationsRef.current = null;
        setJobApplicationsState(previousApplications);
        setCanUndo(false);
    }, []);

    useEffect(() => {
        saveApplications(jobApplications);
    }, [jobApplications]);

    return (
        <ApplicationsContext.Provider value={{ jobApplications, setJobApplications, canUndo, undoLastOperation }}>
            {children}
        </ApplicationsContext.Provider>
    );
}
