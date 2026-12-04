import { Bell, Search } from "lucide-react";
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

export default function Header({ activeTab }) {
    const currentPage = pageDetails[activeTab] || pageDetails.dashboard;

    return (
        <header className="flex min-h-20 flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
            <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    Job Tracker
                </p>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                    {currentPage.title}
                </h1>
                <p className="mt-0.5 text-sm text-slate-500">
                    {currentPage.description}
                </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <ThemeToggle />
                {activeTab === "analytics" && <div className="relative">
                    <select className="h-10 appearance-none rounded-xl border border-slate-200 bg-white pl-3 pr-9 text-sm text-slate-900 shadow-sm outline-none transition hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10">
                        <option selected>Select period</option>
                        <option value="week">Last 7 days</option>
                        <option value="days">Last 30 days</option>
                        <option value="months">Last 3 months</option>
                        <option value="year">Last year</option>
                        <option value="all">All time</option>
                    </select>
                    <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" height="14" width="14" xmlns="http://www.w3.org/2000/svg"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </div>}


                <button
                    type="button"
                    title="Notifications"
                    aria-label="Notifications"
                    className="relative rounded-lg p-2.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                >
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
                </button>

                <div className="hidden h-8 w-px bg-slate-200 sm:block" />

                <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                        AP
                    </div>
                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold text-slate-900">Alex Popescu</p>
                        <p className="text-xs text-slate-500">Job seeker</p>
                    </div>
                </div>
            </div>
        </header>
    );
}