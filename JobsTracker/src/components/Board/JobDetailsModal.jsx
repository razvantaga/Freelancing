import ActivityHistory from "./ActivityHistory";

/**
 * JobDetailsModal Component - Detailed view of a single job application
 * 
 * Displays comprehensive information about a job application including:
 * - Company and position details
 * - Current status and days in stage
 * - Location and work type
 * - Salary information
 * - Priority and tags
 * - Interview dates and activity timeline
 * - Application timeline (when created, applied, status changes)
 * 
 * Features:
 * - Read-only view of application details
 * - Shows formatted salary with currency and period
 * - Displays activity history using ActivityHistory component
 * - Location formatting and normalization
 * 
 * SUGGESTION: Add an edit button that opens JobFormModal with this job data
 * SUGGESTION: Include notes/comments section for interview feedback
 * SUGGESTION: Add export to PDF or print functionality
 * SUGGESTION: Show salary comparison with market data if available
 * SUGGESTION: Include follow-up reminder section
 */
export default function JobDetailsModal({ job, onClose }) {
    if (!job) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm" onClick={onClose} >
            <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-slate-900/5" onClick={event => event.stopPropagation()} >
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-sm font-semibold text-indigo-700">
                                {job.company?.name?.charAt(0)}
                            </div>

                            <div>
                                <h2 className="text-lg font-semibold tracking-tight text-slate-900">{job.position}</h2>
                                <p className="mt-0.5 text-sm text-slate-500">{job.company?.name}</p>
                            </div>
                        </div>
                    </div>

                    <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40" aria-label="Close modal" > ✕</button>
                </div>

                <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Current status</p>
                            <span className="mt-2 inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium capitalize text-indigo-700 ring-1 ring-inset ring-indigo-600/20">{job.status}</span>
                        </div>

                        <div className="text-right">
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Days in stage</p>
                            <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">{job.daysInStage ?? 0} days</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <DetailItem label="Company" value={job.company?.name} />
                        <DetailItem label="Position" value={job.position} />
                        <DetailItem label="Location" value={formatLocation(job.location)} />
                        <DetailItem label="Work type" value={job.location?.type || "Hybrid"} />
                        <DetailItem label="Salary" value={formatSalary(job.salary)} />
                        <DetailItem label="Priority" value={job.priority ? job.priority.charAt(0).toUpperCase() + job.priority.slice(1) : "Not specified"} />
                        <DetailItem label="Tags" value={job.tags?.length ? job.tags.join(", ") : "No tags"} />
                        <DetailItem label="Applied on" value={job.appliedAt ? new Date(job.appliedAt).toLocaleDateString() : "Not specified"} />
                    </div>

                    {/* Dates */}
                    <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5">
                        <h3 className="text-base font-semibold text-slate-900"> Timeline </h3>

                        <div className="mt-4 space-y-3">
                            <TimelineItem label="Application created" value={job.createdAt} />
                            <TimelineItem label="Current stage started" value={job.stageStartedAt} />
                            <TimelineItem label="Last updated" value={job.updatedAt} />
                        </div>
                    </div>

                    {/* Notes */}
                    <div className="mt-6">
                        <h3 className="text-base font-semibold text-slate-900">Notes</h3>
                        <div className="mt-2 rounded-2xl border border-slate-200/80 bg-white p-5 text-sm leading-6 text-slate-600 shadow-sm">{job.notes || "No notes added yet."}</div>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="inline-flex h-10 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                        >
                            Close
                        </button>

                        {job.jobUrl && (
                            <a
                                href={job.jobUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex h-10 items-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                            >
                                View job posting ↗
                            </a>
                        )}
                    </div>
                    <ActivityHistory activity={job.activity || []} />
                </div>
            </div>
        </div>
    );
}


function DetailItem({ label, value }) {
    return (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
            <p className="mt-1.5 text-sm font-medium text-slate-900">{value}</p>
        </div>
    );
}


function formatLocation(location) {
    if (!location) return "Not specified";

    const place = [location.city, location.country].filter(Boolean).join(", ");
    return place || location.type || "Not specified";
}


function formatSalary(salary) {
    if (!salary) return "Not specified";

    const range = [salary.min, salary.max].filter(value => value != null).join(" - ");
    return range ? `${range} ${salary.currency ?? ""}`.trim() : "Not specified";
}


function TimelineItem({ label, value }) {
    return (
        <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-slate-500">{label}</span>
            <span className="text-sm font-medium text-slate-900">{value ? new Date(value).toLocaleDateString() : "—"}</span>
        </div>
    );
}
