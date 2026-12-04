import { TriangleAlert } from "lucide-react";

export default function Main({ jobsApplications }) {
    const active = jobsApplications.filter(app => app.status !== "applied").length;
    const interviewing = jobsApplications.filter(app => app.status === "interviewing").length;
    const offers = jobsApplications.filter(app => app.status === "offer").length;
    const rejected = jobsApplications.filter(app => app.status === "rejected").length;
    const progressItems = [
        { label: "Active", count: active, color: "bg-indigo-500" },
        { label: "Interviewing", count: interviewing, color: "bg-violet-500" },
        { label: "Offer", count: offers, color: "bg-emerald-500" },
        { label: "Rejected", count: rejected, color: "bg-rose-500" },
    ];

    const nextInterviews = jobsApplications.filter(app => app.status === "interviewing" && new Date(app.interviewDate) > new Date()).sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate)).slice(0, 4);
    const needAttention = jobsApplications.filter(app => app.status === "applied" && new Date(app.applicationDate) < new Date(new Date().setDate(new Date().getDate() - 7)));

    return (
        <>
            {/* Cards */}
            <section className="mx-auto w-full max-w-9xl px-4 py-5 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md hover:border-slate-300 ">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-500">Total apllications</span>
                        </div>
                        <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{jobsApplications.length}</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md hover:border-slate-300">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-500">Total active</span>
                        </div>
                        <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{active}</p>
                    </div>

                    <div className="rounded-2xl border border-violet-100 bg-violet-50/40 p-5 shadow-sm transition hover:shadow-md hover:border-violet-200">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-violet-700">Total interviewing</span>
                        </div>
                        <p className="mt-2 text-3xl font-semibold tracking-tight text-violet-700">{interviewing}</p>
                    </div>

                    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5 shadow-sm transition hover:shadow-md hover:border-emerald-200">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-emerald-700">Total offer</span>
                        </div>
                        <p className="mt-2 text-3xl font-semibold tracking-tight text-emerald-700">{offers}</p>
                    </div>

                    <div className="rounded-2xl border border-rose-100 bg-rose-50/40 p-5 shadow-sm transition hover:shadow-md hover:border-rose-200">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-rose-700">Total rejected</span>
                            </div>
                        </div>
                        <p className="mt-2 text-3xl font-semibold tracking-tight text-rose-700">{rejected}</p>
                    </div>
                </div>
            </section>

            <div className="mx-auto flex w-full max-w-9xl gap-6 py-5 px-4 sm:px-6 lg:px-8">

                {/* Progress bar */}
                <div className="w-full max-w-4xl rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-6 flex items-start justify-between gap-4">
                        <div>
                            <h2 className="text-base font-semibold text-slate-900">Application progress</h2>
                            <p className="mt-1 text-sm text-slate-500">Your applications by current stage.</p>
                        </div>
                        <span className="whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">{jobsApplications.length} total</span>
                    </div>

                    <div className="space-y-5">
                        {progressItems.map((item) => {
                            const percentage = jobsApplications.length ? Math.round((item.count / jobsApplications.length) * 100) : 0;

                            return (
                                <div key={item.label}>
                                    <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                                        <span className="font-medium text-slate-700">{item.label}</span>
                                        <span className="text-slate-500">
                                            {item.count} <span className="text-slate-300">/</span> {percentage}%
                                        </span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label={`${item.label} applications`} aria-valuenow={percentage} aria-valuemin="0" aria-valuemax="100"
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
                <div className="w-full rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                    <h2 className="text-base font-semibold text-slate-900">See next interviews</h2>
                    <p className="mt-1 text-sm text-slate-500">Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque, provident!</p>

                    {nextInterviews.length === 0 ? (
                        <p className="mt-4 text-sm text-slate-500">No upcoming interviews.</p>
                    ) : (
                        nextInterviews.map((interview) => (
                            <div key={interview.id} className="flex items-start space-x-3 rounded-xl p-4 transition hover:bg-slate-50">
                                <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-violet-500"></div>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-slate-900">{interview.position} at {interview.company}</p>
                                    <p className="mt-0.5 text-xs text-slate-500">{new Date(interview.interviewDate).toLocaleDateString()} - {interview.interviewType}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            <div className="mx-auto mt-5 w-full max-w-9xl px-4 pb-8 sm:px-6 lg:px-8">
                <section className="rounded-2xl border border-amber-200/80 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                            <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
                                <TriangleAlert className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div>
                                <h2 className="text-base font-semibold text-slate-900">Needs attention</h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Follow up on these applications soon.
                                </p>
                            </div>
                        </div>
                        <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">{needAttention.length}</span>
                    </div>

                    <div className="divide-y divide-slate-100 rounded-xl border border-slate-100">
                        {needAttention.map((item) => (
                            <div key={item} className="flex items-center justify-between gap-4 px-4 py-3.5 transition hover:bg-slate-50/70">
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                                    <p className="truncate text-sm font-semibold text-slate-700">{item}</p>
                                </div>
                                <span className="shrink-0 text-xs font-medium text-slate-400">Review</span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </>
    )
}