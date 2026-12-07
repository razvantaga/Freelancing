import { TriangleAlert } from "lucide-react";
import { APPLICATION_STATUS, getStats } from "../../lib/applicationStatus";

/**
 * Main Component - Dashboard "Dashboard" tab (overview)
 *
 * Shows the summary metrics, the applications that need attention
 * and the upcoming interviews.
 *
 * Props:
 * - jobsApplications: Applications used for the overview
 */
export default function Main({ jobsApplications }) {
    const { active, interviewing, offer: offers, rejected } = getStats(jobsApplications);
    const progressItems = [
        { label: "Active", count: active, color: "bg-sky-500" },
        { label: "Interviewing", count: interviewing, color: "bg-violet-500" },
        { label: "Offer", count: offers, color: "bg-emerald-500" },
        { label: "Rejected", count: rejected, color: "bg-rose-500" },
    ];

    const nextInterviews = jobsApplications.filter(app => app.status === APPLICATION_STATUS.INTERVIEWING && new Date(app.interviewDate) > new Date()).sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate)).slice(0, 4);
    const needAttention = jobsApplications.filter(app => app.status === APPLICATION_STATUS.APPLIED && new Date(app.applicationDate) < new Date(new Date().setDate(new Date().getDate() - 7)));

    return (
        <>
            {/* Cards */}
            <section className="mx-auto w-full max-w-9xl px-4 py-5 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    <div className="card card-interactive p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-ink-subdued">Total applications</span>
                        </div>
                        <p className="mt-2 text-2xl font-bold tracking-tight text-ink">{jobsApplications.length}</p>
                    </div>

                    <div className="card card-interactive p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-ink-subdued">Total active</span>
                        </div>
                        <p className="mt-2 text-2xl font-bold tracking-tight text-ink">{active}</p>
                    </div>

                    <div className="card card-interactive p-5">
                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-sm font-medium text-ink-subdued"><span className="h-2 w-2 rounded-full bg-violet-500" />Total interviewing</span>
                        </div>
                        <p className="mt-2 text-2xl font-bold tracking-tight text-ink">{interviewing}</p>
                    </div>

                    <div className="card card-interactive p-5">
                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-sm font-medium text-ink-subdued"><span className="h-2 w-2 rounded-full bg-emerald-500" />Total offer</span>
                        </div>
                        <p className="mt-2 text-2xl font-bold tracking-tight text-ink">{offers}</p>
                    </div>

                    <div className="card card-interactive p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="flex items-center gap-2 text-sm font-medium text-ink-subdued"><span className="h-2 w-2 rounded-full bg-rose-500" />Total rejected</span>
                            </div>
                        </div>
                        <p className="mt-2 text-2xl font-bold tracking-tight text-ink">{rejected}</p>
                    </div>
                </div>
            </section>

            <div className="mx-auto flex w-full max-w-9xl gap-6 py-5 px-4 sm:px-6 lg:px-8">

                {/* Progress bar */}
                <div className="w-full max-w-4xl card p-5  sm:p-6">
                    <div className="mb-6 flex items-start justify-between gap-4">
                        <div>
                            <h2 className="text-sm font-semibold text-ink">Application progress</h2>
                            <p className="mt-1 text-sm text-ink-subdued">Your applications by current stage.</p>
                        </div>
                        <span className="whitespace-nowrap rounded-full bg-surface px-2 py-0.5 text-xs font-semibold text-ink-subdued">{jobsApplications.length} total</span>
                    </div>

                    <div className="space-y-5">
                        {progressItems.map((item) => {
                            const percentage = jobsApplications.length ? Math.round((item.count / jobsApplications.length) * 100) : 0;

                            return (
                                <div key={item.label}>
                                    <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                                        <span className="font-medium text-ink">{item.label}</span>
                                        <span className="text-ink-subdued">
                                            {item.count} <span className="text-ink-disabled">/</span> {percentage}%
                                        </span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-active" role="progressbar" aria-label={`${item.label} applications`} aria-valuenow={percentage} aria-valuemin="0" aria-valuemax="100"
                                    >
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/*  Upcoming interviews */}
                <div className="w-full card p-5  sm:p-6">
                    <h2 className="text-sm font-semibold text-ink">See next interviews</h2>
                    <p className="mt-1 text-sm text-ink-subdued">Your upcoming interviews, sorted by date.</p>

                    {nextInterviews.length === 0 ? (
                        <p className="mt-4 text-sm text-ink-subdued">No upcoming interviews.</p>
                    ) : (
                        nextInterviews.map((interview) => (
                            <div key={interview.id} className="flex items-start space-x-3 rounded-xl p-4 transition hover:bg-surface-hover">
                                <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-violet-500"></div>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-ink">{interview.position} at {interview.company}</p>
                                    <p className="mt-0.5 text-xs text-ink-subdued">{new Date(interview.interviewDate).toLocaleDateString()} - {interview.interviewType}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            <div className="mx-auto mt-5 w-full max-w-9xl px-4 pb-8 sm:px-6 lg:px-8">
                <section className="card p-5 sm:p-6">
                    <div className="mb-5 flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                            <div className="rounded-lg badge-attention p-2">
                                <TriangleAlert className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div>
                                <h2 className="text-sm font-semibold text-ink">Needs attention</h2>
                                <p className="mt-1 text-sm text-ink-subdued">
                                    Follow up on these applications soon.
                                </p>
                            </div>
                        </div>
                        <span className="badge badge-attention">{needAttention.length}</span>
                    </div>

                    <div className="divide-y divide-line rounded-xl border border-line">
                        {needAttention.map((item) => (
                            <div key={item.id} className="flex items-center justify-between gap-4 px-4 py-3.5 transition hover:bg-surface-hover">
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                                    <p className="truncate text-sm font-semibold text-ink">{item.position} at {item.company?.name || "Unknown company"}</p>
                                </div>
                                <span className="shrink-0 text-xs font-medium text-ink-subdued">Review</span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </>
    )
}