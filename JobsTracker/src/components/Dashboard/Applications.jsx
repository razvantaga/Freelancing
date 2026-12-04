import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

const statusStyles = {
    applied: "bg-sky-50 text-sky-700 ring-sky-600/20",
    interviewing: "bg-violet-50 text-violet-700 ring-violet-600/20",
    offer: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    rejected: "bg-rose-50 text-rose-700 ring-rose-600/20",
};

const priorityStyles = {
    high: "text-rose-600",
    medium: "text-amber-600",
    low: "text-emerald-600",
};

function formatStatus(status = "unknown") {
    return status.replace("_", " ");
}

function formatSalary(salary) {
    if (!salary?.max) return "Not specified";
    return `${salary.currency} ${salary.min?.toLocaleString()} - ${salary.max.toLocaleString()}`;
}

export default function Applications({ jobsApplications }) {
    const [jobsApplicationsState, setJobApplications] = useState(jobsApplications);
    const activeApplications = jobsApplications.filter((application) => application.status !== "rejected").length;
    const pendingActions = jobsApplications.filter((application) => application.nextAction?.date && !application.nextAction.completed,).length;

    return (
        <main className="mx-auto w-full px-4 py-6 sm:px-6 lg:px-8">
            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                <header className="border-b border-slate-100 px-5 py-5 sm:px-6">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <p className="text-sm font-semibold text-indigo-600">Your pipeline</p>
                            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">Applications</h1>
                            <p className="mt-1 text-sm text-slate-500">Track every opportunity from application to offer.</p>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                            <div className="rounded-xl bg-slate-50 px-4 py-2.5 ring-1 ring-inset ring-slate-200/70">
                                <p className="text-xs font-medium text-slate-500">Total</p>
                                <p className="mt-0.5 text-lg font-semibold text-slate-900">{jobsApplications.length}</p>
                            </div>
                            <div className="rounded-xl bg-indigo-50 px-4 py-2.5 ring-1 ring-inset ring-indigo-600/10">
                                <p className="text-xs font-medium text-indigo-600">Active</p>
                                <p className="mt-0.5 text-lg font-semibold text-indigo-700">{activeApplications}</p>
                            </div>
                            <div className="rounded-xl bg-amber-50 px-4 py-2.5 ring-1 ring-inset ring-amber-600/10">
                                <p className="text-xs font-medium text-amber-600">Next actions</p>
                                <p className="mt-0.5 text-lg font-semibold text-amber-700">{pendingActions}</p>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div className="relative w-full sm:max-w-xs">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                        <input
                            className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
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
                        <thead className="border-b border-slate-100 bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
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
                        <tbody className="divide-y divide-slate-100">
                            {jobsApplicationsState.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="px-6 py-4 text-center text-sm text-slate-500">
                                        No applications found.
                                    </td>
                                </tr>
                            ) : (
                                jobsApplicationsState.map((application) => (
                                    <tr key={application.id} className="transition hover:bg-slate-50/70">
                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-slate-900">{application.position}</p>
                                            <p className="mt-1 text-xs text-slate-400">{application.id}</p>
                                        </td>
                                        <td className="px-4 py-4 font-medium text-slate-700">{application.company?.name || "Unknown company"}</td>
                                        <td className="px-4 py-4">
                                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${statusStyles[application.status] || "bg-slate-50 text-slate-700 ring-slate-600/20"}`}>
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
                        <p className="text-base font-semibold text-slate-900">No applications yet</p>
                        <p className="mt-1 text-sm text-slate-500">Add your first application to start tracking your pipeline.</p>
                    </div>
                )}
            </section>
        </main>
    );
}