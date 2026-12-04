export default function CalendarSide({ jobApplications = [] }) {
    const today = new Date();
    const formattedDate = today.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
    });

    const todayFormatted = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

    const startOfToday = new Date(today);
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date(today);
    endOfToday.setHours(23, 59, 59, 999);

    const todayEvents = jobApplications.flatMap(job => {
        const events = [];

        job.interviews?.forEach(interview => {
            const interviewDate = new Date(interview.scheduledAt);

            if (
                interviewDate >= startOfToday &&
                interviewDate <= endOfToday
            ) {
                events.push({
                    id: interview.id,
                    type: "interview",
                    date: interview.scheduledAt,
                    interviewType: interview.interviewType || interview.type || "Interview",
                    job
                });
            }
        });

        return events;
    });

    const sortedEvents = [...todayEvents].sort(
        (a, b) => new Date(a.date) - new Date(b.date)
    );

    const featuredEvents = jobApplications.flatMap(job => {
        const events = [];

        job.interviews?.forEach(interview => {
            const interviewDate = new Date(interview.scheduledAt);

            if (interviewDate > endOfToday) {
                events.push({
                    id: interview.id,
                    type: "interview",
                    date: interview.scheduledAt,
                    interviewType: interview.interviewType || interview.type || "Interview",
                    job
                });
            }
        });

        if (job.appliedAt) {
            const appliedDate = new Date(job.appliedAt);
            if (appliedDate > endOfToday) {
                events.push({
                    id: job.id,
                    type: "applied",
                    date: job.appliedAt,
                    job
                });
            }
        }

        if (job.offerReceivedAt) {
            const offerDate = new Date(job.offerReceivedAt);
            if (offerDate > endOfToday) {
                events.push({
                    id: job.id,
                    type: "offer",
                    date: job.offerReceivedAt,
                    job
                });
            }
        }
        return events;
    });

    const sortedFeaturedEvents = [...featuredEvents].sort(
        (a, b) => new Date(a.date) - new Date(b.date)
    );

    const formatTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
        });
    };


    return (
        <div className="lg:col-span-3 bg-slate-50/60 p-6 border-t lg:border-t-0 lg:border-l border-slate-200/80">
            <h2 className="text-base font-semibold text-slate-900 mb-1">Events for today</h2>
            <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wide mb-5">{todayFormatted}</p>

            <div className="space-y-4">
                {sortedEvents.length === 0 && sortedFeaturedEvents.length === 0 && (
                    <div className="rounded-xl border border-dashed border-slate-200 bg-white p-4 text-sm text-slate-500">
                        No upcoming events for today.
                    </div>
                )}

                {sortedEvents.map((event) => (
                    <div key={event.id} className="flex items-start space-x-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:shadow-md hover:border-slate-300">
                        <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-violet-500"></div>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-900">{event.job.position} at {event.job.company?.name || "Company"}</p>
                            <p className="mt-0.5 text-xs text-slate-500">{formatTime(event.date)} - {event.interviewType}</p>
                        </div>
                    </div>
                ))}
            </div>

            <h2 className="text-base font-semibold text-slate-900 mt-8 mb-4">Upcoming events</h2>
            <div className="space-y-4">
                {sortedFeaturedEvents.length === 0 && (
                    <div className="rounded-xl border border-dashed border-slate-200 bg-white p-4 text-sm text-slate-500">
                        No future events.
                    </div>
                )}

                {sortedFeaturedEvents.map((event) => (
                    <div key={`${event.type}-${event.id}`} className="flex items-start space-x-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:shadow-md hover:border-slate-300">
                        <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-500"></div>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-900">{event.job.position} at {event.job.company?.name || "Company"}</p>
                            <p className="mt-0.5 text-xs text-slate-500">
                                {event.date} - {formatTime(event.date)} - {event.type === "interview" ? event.interviewType : event.type === "applied" ? "Applied" : "Offer received"}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80">
                <p className="text-xs text-slate-400 text-center">Fus orar: EET (Bucharest)</p>
            </div>
        </div>
    )
}