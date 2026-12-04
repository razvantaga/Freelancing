const STORAGE_KEY = "job-tracker-applications";

export function getApplications() {
    const storedApplications = localStorage.getItem(STORAGE_KEY);

    if (!storedApplications) {
        return null;
    }

    return JSON.parse(storedApplications);
}

export function saveApplications(applications) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
}