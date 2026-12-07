import { createContext, useContext } from "react";

export const ApplicationsContext = createContext(null);

/**
 * Returns the shared job applications data:
 * - jobApplications: the current list (see the JobApplication typedef in applicationStatus.js)
 * - setJobApplications: updates the list (accepts a value or an updater function) and enables undo
 * - canUndo / undoLastOperation: restores the list from before the last change
 */
export function useApplications() {
    const context = useContext(ApplicationsContext);
    if (!context) {
        throw new Error("useApplications must be used within an ApplicationsProvider.");
    }
    return context;
}
