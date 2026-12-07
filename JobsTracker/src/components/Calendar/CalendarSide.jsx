/**
 * CalendarSide Component - Sidebar next to the calendar grid
 *
 * Lists today's interviews and the upcoming ones, sorted by date.
 *
 * Props:
 * - jobApplications: Applications whose interviews are listed
 */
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
        <div className="lg:col-span-3 bg-surface-subdued p-4 sm:p-5 border-t lg:border-t-0 lg:border-l border-line">
            <h2 className="text-[13px] font-semibold text-ink mb-0.5">Events for today</h2>
            <p className="text-xs text-ink-subdued mb-3">{todayFormatted}</p>

            <div className="space-y-2">
                {sortedEvents.length === 0 && sortedFeaturedEvents.length === 0 && (
                    <div className="rounded-lg border border-dashed border-line-strong/50 p-3 text-[13px] text-ink-subdued">
                        No upcoming events for today.
                    </div>
                )}

                {sortedEvents.map((event) => (
                    <div key={event.id} className="card card-interactive flex items-start gap-2.5 p-3">
                        <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-violet-500"></div>
                        <div className="min-w-0">
                            <p className="truncate text-[13px] font-semibold text-ink">{event.job.position} at {event.job.company?.name || "Company"}</p>
                            <p className="mt-0.5 text-xs text-ink-subdued">{formatTime(event.date)} - {event.interviewType}</p>
                        </div>
                    </div>
                ))}
            </div>

            <h2 className="text-[13px] font-semibold text-ink mt-6 mb-3">Upcoming events</h2>
            <div className="space-y-2">
                {sortedFeaturedEvents.length === 0 && (
                    <div className="rounded-lg border border-dashed border-line-strong/50 p-3 text-[13px] text-ink-subdued">
                        No future events.
                    </div>
                )}

                {sortedFeaturedEvents.map((event) => (
                    <div key={`${event.type}-${event.id}`} className="card card-interactive flex items-start gap-2.5 p-3">
                        <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sky-500"></div>
                        <div className="min-w-0">
                            <p className="truncate text-[13px] font-semibold text-ink">{event.job.position} at {event.job.company?.name || "Company"}</p>
                            <p className="mt-0.5 text-xs text-ink-subdued">
                                {event.date} - {formatTime(event.date)} - {event.type === "interview" ? event.interviewType : event.type === "applied" ? "Applied" : "Offer received"}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-4 border-t border-line">
                <p className="text-xs text-ink-subdued text-center">Time zone: EET (Bucharest)</p>
            </div>
        </div>
    )
}