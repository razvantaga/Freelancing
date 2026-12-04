import { FiX } from "react-icons/fi";
import ActivityHistory from "./ActivityHistory";

const statusBadgeClasses = {
    applied: "badge-info",
    interviewing: "badge-magic",
    offer: "badge-success",
    rejected: "badge-critical",
};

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
        <div className="overlay z-50 flex items-center justify-center p-4" onClick={onClose} >
            <div className="modal max-w-2xl" onClick={event => event.stopPropagation()} >
                <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-active text-sm font-bold uppercase text-ink-subdued">
                                {job.company?.name?.charAt(0)}
                            </div>

                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <h2 className="text-base font-semibold text-ink">{job.position}</h2>
                                    <span className={`badge capitalize ${statusBadgeClasses[job.status] || ""}`}>{job.status}</span>
                                </div>
                                <p className="mt-0.5 text-[13px] text-ink-subdued">{job.company?.name}</p>
                            </div>
                        </div>
                    </div>

                    <button type="button" onClick={onClose} className="btn-plain" aria-label="Close modal" ><FiX size={16} /></button>
                </div>

                <div className="max-h-[70vh] overflow-y-auto px-5 py-4">
                    <div className="mb-4 grid grid-cols-2 overflow-hidden rounded-lg border border-line">
                        <div className="px-4 py-3">
                            <p className="text-xs font-medium text-ink-subdued">Current status</p>
                            <p className="mt-1 text-[13px] font-semibold capitalize text-ink">{job.status}</p>
                        </div>

                        <div className="border-l border-line px-4 py-3">
                            <p className="text-xs font-medium text-ink-subdued">Days in stage</p>
                            <p className="mt-1 text-[13px] font-semibold text-ink">{job.daysInStage ?? 0} days</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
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
                    <div className="mt-5 rounded-lg bg-surface-subdued p-4">
                        <h3 className="text-[13px] font-semibold text-ink"> Timeline </h3>

                        <div className="mt-3 space-y-2">
                            <TimelineItem label="Application created" value={job.createdAt} />
                            <TimelineItem label="Current stage started" value={job.stageStartedAt} />
                            <TimelineItem label="Last updated" value={job.updatedAt} />
                        </div>
                    </div>

                    {/* Notes */}
                    <div className="mt-5">
                        <h3 className="text-[13px] font-semibold text-ink">Notes</h3>
                        <div className="mt-2 rounded-lg border border-line p-4 text-[13px] leading-5 text-ink-subdued">{job.notes || "No notes added yet."}</div>
                    </div>

                    <div className="mt-5 flex items-center justify-end gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="btn"
                        >
                            Close
                        </button>

                        {job.jobUrl && (
                            <a
                                href={job.jobUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-primary"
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
        <div className="bg-surface px-4 py-3">
            <p className="text-xs font-medium text-ink-subdued">{label}</p>
            <p className="mt-1 text-[13px] font-medium text-ink">{value}</p>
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
            <span className="text-[13px] text-ink-subdued">{label}</span>
            <span className="text-[13px] font-medium text-ink">{value ? new Date(value).toLocaleDateString() : "—"}</span>
        </div>
    );
}
