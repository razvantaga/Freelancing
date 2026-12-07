const STORAGE_KEY = "job-tracker-applications";

/**
 * Reads the saved applications from localStorage.
 * Returns null when nothing was saved yet.
 */
export function getApplications() {
    const storedApplications = localStorage.getItem(STORAGE_KEY);

    if (!storedApplications) {
        return null;
    }

    return JSON.parse(storedApplications);
}

/**
 * Saves the applications list in localStorage.
 */
export function saveApplications(applications) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
}