import { Search } from "lucide-react";
import { useState } from "react";
import { getStats } from "../../lib/applicationStatus";

const statusStyles = {
    applied: "badge-info",
    interviewing: "badge-magic",
    offer: "badge-success",
    rejected: "badge-critical",
};

const priorityStyles = {
    high: "text-critical",
    medium: "text-[var(--jt-attention-ink)]",
    low: "text-[var(--jt-success-ink)]",
};

function formatStatus(status = "unknown") {
    return status.replace("_", " ");
}

function formatSalary(salary) {
    if (!salary?.max) return "Not specified";
    return `${salary.currency} ${salary.min?.toLocaleString()} - ${salary.max.toLocaleString()}`;
}

/**
 * Applications Component - Dashboard "Applications" tab
 *
 * Table of all applications with a search field.
 *
 * Props:
 * - jobsApplications: Applications shown in the table
 */
export default function Applications({ jobsApplications }) {
    const [jobsApplicationsState, setJobApplications] = useState(jobsApplications);
    const { active: activeApplications } = getStats(jobsApplications);
    const pendingActions = jobsApplications.filter((application) => application.nextAction?.date && !application.nextAction.completed,).length;

    return (
        <main className="mx-auto w-full px-4 py-6 sm:px-6 lg:px-8">
            <section className="overflow-hidden card ">
                <header className="border-b border-line px-5 py-5 sm:px-6">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <p className="text-sm font-semibold text-ink-subdued">Your pipeline</p>
                            <h1 className="mt-1 text-xl font-bold tracking-tight text-ink">Applications</h1>
                            <p className="mt-1 text-sm text-ink-subdued">Track every opportunity from application to offer.</p>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                            <div className="rounded-xl bg-surface-subdued px-4 py-2.5">
                                <p className="text-xs font-medium text-ink-subdued">Total</p>
                                <p className="mt-0.5 text-lg font-semibold text-ink">{jobsApplications.length}</p>
                            </div>
                            <div className="rounded-lg bg-surface-subdued px-4 py-2.5">
                                <p className="text-xs font-medium text-ink-subdued">Active</p>
                                <p className="mt-0.5 text-lg font-semibold text-ink">{activeApplications}</p>
                            </div>
                            <div className="rounded-lg bg-surface-subdued px-4 py-2.5">
                                <p className="text-xs font-medium text-ink-subdued">Next actions</p>
                                <p className="mt-0.5 text-lg font-semibold text-ink">{pendingActions}</p>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="flex flex-col gap-3 border-b border-line bg-surface-subdued px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div className="relative w-full sm:max-w-xs">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subdued" aria-hidden="true" />
                        <input
                            className="input pl-9"
                            placeholder="Search applications"
                            aria-label="Search applications"
                            onChange={(e) => {
                                const searchTerm = e.target.value.toLowerCase();
                                const filteredApplications = jobsApplications.filter((application) =>
                                    application.position.toLowerCase().includes(searchTerm) ||
                                    application.company.name.toLowerCase().includes(searchTerm) ||
                                    application.status.toLowerCase().includes(searchTerm) ||
                                    application.priority.toLowerCase().includes(searchTerm)
                                );
                                setJobApplications(filteredApplications);
                            }}
                        />
                    </div>
                    {/* <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
                    >
                        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                        Filters
                    </button> */}
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-[900px] w-full text-left text-sm">
                        <thead className="border-b border-line bg-surface-subdued text-xs font-medium uppercase tracking-wide text-ink-subdued">
                            <tr>
                                <th scope="col" className="px-6 py-3 font-medium">Position</th>
                                <th scope="col" className="px-4 py-3 font-medium">Company</th>
                                <th scope="col" className="px-4 py-3 font-medium">Status</th>
                                <th scope="col" className="px-4 py-3 font-medium">Applied</th>
                                <th scope="col" className="px-4 py-3 font-medium">Salary range</th>
                                <th scope="col" className="px-4 py-3 font-medium">Priority</th>
                                <th scope="col" className="px-6 py-3 text-right font-medium">Next action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-line">
                            {jobsApplicationsState.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="px-6 py-4 text-center text-sm text-ink-subdued">
                                        No applications found.
                                    </td>
                                </tr>
                            ) : (
                                jobsApplicationsState.map((application) => (
                                    <tr key={application.id} className="transition hover:bg-surface-hover">
                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-ink">{application.position}</p>
                                            <p className="mt-1 text-xs text-ink-subdued">{application.id}</p>
                                        </td>
                                        <td className="px-4 py-4 font-medium text-ink">{application.company?.name || "Unknown company"}</td>
                                        <td className="px-4 py-4">
                                            <span className={`badge capitalize ${statusStyles[application.status] || ""}`}>
                                                {formatStatus(application.status)}
                                            </span>
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 text-ink-subdued">
                                            {application.appliedAt
                                                ? new Date(application.appliedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                                                : "-"}
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 text-ink-subdued">{formatSalary(application.salary)}</td>
                                        <td className={`px-4 py-4 text-sm font-semibold capitalize ${priorityStyles[application.priority] || "text-ink-subdued"}`}>
                                            {application.priority || "Normal"}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <p className="font-medium text-ink">{application.nextAction?.type?.replace("_", " ") || "No action"}</p>
                                            <p className="mt-1 text-xs text-ink-subdued">{application.nextAction?.date || "Not scheduled"}</p>
                                        </td>
                                    </tr>
                                ))
                            )}

                        </tbody>
                    </table>
                </div>

                {/*                             
                            {jobsApplicationsState.map((application) => (
                                <tr key={application.id} className="transition hover:bg-slate-50/80">
                                    <td className="px-6 py-4">
                                        <p className="font-semibold text-slate-800">{application.position}</p>
                                        <p className="mt-1 text-xs text-slate-400">{application.id}</p>
                                    </td>
                                    <td className="px-4 py-4 font-medium text-slate-700">{application.company?.name || "Unknown company"}</td>
                                    <td className="px-4 py-4">
                                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyles[application.status] || "bg-slate-100 text-slate-700"}`}>
                                            {formatStatus(application.status)}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                                        {application.appliedAt
                                            ? new Date(application.appliedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                                            : "-"}
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-4 text-slate-600">{formatSalary(application.salary)}</td>
                                    <td className={`px-4 py-4 text-sm font-semibold capitalize ${priorityStyles[application.priority] || "text-slate-500"}`}>
                                        {application.priority || "Normal"}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <p className="font-medium text-slate-700">{application.nextAction?.type?.replace("_", " ") || "No action"}</p>
                                        <p className="mt-1 text-xs text-slate-400">{application.nextAction?.date || "Not scheduled"}</p>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div> */}

                {jobsApplications.length === 0 && (
                    <div className="px-6 py-12 text-center">
                        <p className="text-sm font-semibold text-ink">No applications yet</p>
                        <p className="mt-1 text-sm text-ink-subdued">Add your first application to start tracking your pipeline.</p>
                    </div>
                )}
            </section>
        </main>
    );
}