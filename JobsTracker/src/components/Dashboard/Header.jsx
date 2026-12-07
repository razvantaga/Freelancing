import { Bell } from "lucide-react";
import ThemeToggle from "../ThemeToggle";

const pageDetails = {
    dashboard: {
        title: "Dashboard",
        description: "Overview of your job search activity.",
    },
    analytics: {
        title: "Analytics",
        description: "Understand your application progress.",
    },
    applications: {
        title: "Applications",
        description: "Manage and track every application.",
    },
    activity: {
        title: "Activity",
        description: "Keep up with your latest updates.",
    },
    calendar: {
        title: "Calendar",
        description: "Review your upcoming interviews and tasks.",
    },
};

/**
 * Header Component - Dashboard page header
 *
 * Shows the title and description of the active tab (see pageDetails) and the theme toggle.
 *
 * Props:
 * - activeTab: Id of the selected tab
 */
export default function Header({ activeTab }) {
    const currentPage = pageDetails[activeTab] || pageDetails.dashboard;

    return (
        <header className="flex min-h-20 flex-wrap items-center justify-between gap-4 border-b border-line bg-surface px-5 py-4 sm:px-8">
            <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-subdued">
                    Job Tracker
                </p>
                <h1 className="mt-1 text-xl font-bold tracking-tight text-ink">
                    {currentPage.title}
                </h1>
                <p className="mt-0.5 text-sm text-ink-subdued">
                    {currentPage.description}
                </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <ThemeToggle />
                {activeTab === "analytics" && <div className="relative">
                    <select className="select w-auto" defaultValue="">
                        <option value="">Select period</option>
                        <option value="week">Last 7 days</option>
                        <option value="days">Last 30 days</option>
                        <option value="months">Last 3 months</option>
                        <option value="year">Last year</option>
                        <option value="all">All time</option>
                    </select>
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-subdued" height="14" width="14" xmlns="http://www.w3.org/2000/svg"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </div>}


                <button
                    type="button"
                    title="Notifications"
                    aria-label="Notifications"
                    className="relative rounded-lg p-2.5 text-ink-subdued transition-colors hover:bg-surface-active hover:text-ink focus-visible:outline-2 focus-visible:outline-focus"
                >
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-surface" />
                </button>

                <div className="hidden h-8 w-px bg-line sm:block" />

                <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-topbar text-sm font-semibold text-white">
                        AP
                    </div>
                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold text-ink">Alex Popescu</p>
                        <p className="text-xs text-ink-subdued">Job seeker</p>
                    </div>
                </div>
            </div>
        </header>
    );
}