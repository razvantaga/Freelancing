import { useMemo, useState } from "react";
import { Activity as ActivityIcon, BriefcaseBusiness, CalendarDays, CheckCircle2, CircleDollarSign, Clock3, FileText, Filter, Search, Send, Sparkles } from "lucide-react";

const eventTypes = [
    { value: "all", label: "All activity" },
    { value: "application", label: "Applications" },
    { value: "interview", label: "Interviews" },
    { value: "status", label: "Status changes" },
    { value: "offer", label: "Offers" },
];

const eventStyles = {
    application: { icon: Send, color: "badge-info", label: "Application" },
    interview: { icon: CalendarDays, color: "badge-magic", label: "Interview" },
    status: { icon: ActivityIcon, color: "badge-attention", label: "Status update" },
    offer: { icon: CircleDollarSign, color: "badge-success", label: "Offer" },
    update: { icon: FileText, color: "bg-surface-active text-ink-subdued", label: "Details updated" },
};

const formatType = (value = "") => value.replaceAll("_", " ");

const formatDate = (value, options = {}) => {
    if (!value) return "Unknown date";

    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        ...options,
    }).format(new Date(value));
};

function buildActivity(application) {
    const events = Array.isArray(application.activity) ? application.activity : [];
    const milestones = [];

    if (application.createdAt) {
        milestones.push({
            id: `${application.id}-created`,
            type: "application",
            createdAt: application.createdAt,
            title: "Application added",
            description: `You started tracking ${application.position}.`,
        });
    }

    if (application.appliedAt) {
        milestones.push({
            id: `${application.id}-applied`,
            type: "application",
            createdAt: application.appliedAt,
            title: "Application submitted",
            description: `Application sent via ${application.source || "your chosen source"}.`,
        });
    }

    (application.interviews || []).forEach((interview) => {
        milestones.push({
            id: interview.id || `${application.id}-interview`,
            type: "interview",
            createdAt: interview.scheduledAt,
            title: `${formatType(interview.type || "Interview")} interview scheduled`,
            description: `${interview.durationMinutes || 30} minutes${interview.status ? ` - ${formatType(interview.status)}` : ""}.`,
        });
    });

    if (application.offer?.receivedAt) {
        milestones.push({
            id: `${application.id}-offer`,
            type: "offer",
            createdAt: application.offer.receivedAt,
            title: "Offer received",
            description: `${application.offer.currency} ${application.offer.baseSalary?.toLocaleString() || "Salary details available"}.`,
        });
    }

    return [
        ...events.map((event) => ({
            ...event,
            type: event.type === "status_changed" ? "status" : event.type === "updated" ? "update" : event.type,
            title: event.type === "status_changed" ? "Application status changed" : event.type === "updated" ? "Application updated" : "Application created",
            description: event.type === "status_changed"
                ? `Moved from ${formatType(event.from)} to ${formatType(event.to || event.updatedStatus)}.`
                : event.type === "updated"
                    ? `${event.changes?.length || 0} detail${event.changes?.length === 1 ? "" : "s"} updated.`
                    : "Application added to your tracker.",
        })),
        ...milestones,
    ].map((event) => ({
        ...event,
        applicationId: application.id,
        position: application.position,
        company: application.company?.name || "Unknown company",
        status: application.status,
        priority: application.priority,
    }));
}

/**
 * Activity Component - Dashboard "Activity" tab
 *
 * Builds a timeline of events from every application (see buildActivity),
 * newest first, with search and filtering by event type.
 *
 * Props:
 * - jobsApplications: Applications used to build the timeline
 */
export default function Activity({ jobsApplications = [] }) {
    const [search, setSearch] = useState("");
    const [selectedType, setSelectedType] = useState("all");

    const allActivity = useMemo(
        () => jobsApplications.flatMap(buildActivity).sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt)),
        [jobsApplications],
    );

    const filteredActivity = allActivity.filter((event) => {
        const matchesType = selectedType === "all" || event.type === selectedType;
        const searchValue = `${event.title} ${event.description} ${event.position} ${event.company}`.toLowerCase();
        return matchesType && searchValue.includes(search.toLowerCase());
    });

    const groupedActivity = filteredActivity.reduce((groups, event) => {
        const group = formatDate(event.createdAt, { weekday: "long" });
        groups[group] = [...(groups[group] || []), event];
        return groups;
    }, {});

    const today = new Date();
    const thisWeek = allActivity.filter((event) => (today - new Date(event.createdAt)) / 86400000 <= 7).length;
    const interviews = allActivity.filter((event) => event.type === "interview").length;
    const offers = allActivity.filter((event) => event.type === "offer").length;

    return (
        <main className="mx-auto w-full px-4 py-6 sm:px-6 lg:px-8">
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
                <section className="min-w-0 overflow-hidden card ">
                    <div className="border-b border-line px-5 py-5 sm:px-6">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                            <div>
                                <div className="flex items-center gap-2 text-sm font-semibold text-ink-subdued">
                                    <ActivityIcon className="h-4 w-4" />
                                    Timeline
                                </div>
                                <h2 className="mt-1 text-xl font-bold tracking-tight text-ink">Activity history</h2>
                                <p className="mt-1 text-sm text-ink-subdued">A complete record of what is happening across your job search.</p>
                            </div>
                            <span className="badge badge-success w-fit gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                Live pipeline
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 border-b border-line bg-surface-subdued px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                        <div className="relative min-w-0 flex-1">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subdued" aria-hidden="true" />
                            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search activity, companies, or roles" aria-label="Search activity"
                                className="input pl-9"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <Filter className="h-4 w-4 text-ink-subdued" aria-hidden="true" />
                            <select value={selectedType} onChange={(event) => setSelectedType(event.target.value)} aria-label="Filter activity type"
                                className="input w-auto"
                            >
                                {eventTypes.map((type) => <option key={type.value} value={type.value}>{type.label}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="px-5 py-6 sm:px-8">
                        {Object.keys(groupedActivity).length > 0 ? Object.entries(groupedActivity).map(([date, events]) => (
                            <div key={date} className="mb-8 last:mb-0">
                                <div className="mb-4 flex items-center gap-3">
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-ink-subdued">{date}</h3>
                                    <div className="h-px flex-1 bg-surface-active" />
                                </div>
                                <div className="relative space-y-5 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-px before:bg-line">
                                    {events.map((event) => {
                                        const style = eventStyles[event.type] || eventStyles.update;
                                        const Icon = style.icon;
                                        return (
                                            <article key={event.id} className="relative flex gap-4">
                                                <div className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-4 ring-surface ${style.color}`}>
                                                    <Icon className="h-4 w-4" aria-hidden="true" />
                                                </div>
                                                <div className="min-w-0 flex-1 card card-interactive p-4">
                                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                                        <div>
                                                            <div className="flex flex-wrap items-center gap-2">
                                                                <h4 className="text-sm font-semibold text-ink">{event.title}</h4>
                                                                <span className="rounded-md bg-surface-active px-2 py-0.5 text-xs font-medium text-ink-subdued">{style.label}</span>
                                                            </div>
                                                            <p className="mt-1 text-sm text-ink-subdued">{event.description}</p>
                                                        </div>
                                                        <time className="shrink-0 text-xs font-medium text-ink-subdued" dateTime={event.createdAt}>
                                                            {formatDate(event.createdAt, { hour: "numeric", minute: "2-digit" })}
                                                        </time>
                                                    </div>
                                                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-3 text-xs text-ink-subdued">
                                                        <span className="font-semibold text-ink">{event.position}</span>
                                                        <span>at {event.company}</span>
                                                        {event.priority && <span className="capitalize">{event.priority} priority</span>}
                                                    </div>
                                                </div>
                                            </article>
                                        );
                                    })}
                                </div>
                            </div>
                        )) : (
                            <div className="rounded-xl border border-dashed border-line bg-surface-subdued px-5 py-14 text-center">
                                <Sparkles className="mx-auto h-8 w-8 text-ink-disabled" />
                                <h3 className="mt-3 text-sm font-semibold text-ink">No matching activity</h3>
                                <p className="mt-1 text-sm text-ink-subdued">Try another search term or activity type.</p>
                            </div>
                        )}
                    </div>
                </section>

                <aside className="space-y-6">
                    <section className="card p-5 ">
                        <div className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-ink-subdued" />
                            <h2 className="text-sm font-semibold text-ink">Activity overview</h2>
                        </div>
                        <div className="mt-5 divide-y divide-line">
                            <div className="flex items-center justify-between py-3 first:pt-0">
                                <span className="flex items-center gap-2 text-sm text-ink-subdued"><Clock3 className="h-4 w-4 text-ink-subdued" />Last 7 days</span>
                                <strong className="font-semibold text-ink">{thisWeek}</strong>
                            </div>
                            <div className="flex items-center justify-between py-3">
                                <span className="flex items-center gap-2 text-sm text-ink-subdued"><CalendarDays className="h-4 w-4 text-violet-500" />Interviews</span>
                                <strong className="font-semibold text-ink">{interviews}</strong>
                            </div>
                            <div className="flex items-center justify-between py-3 last:pb-0">
                                <span className="flex items-center gap-2 text-sm text-ink-subdued"><CheckCircle2 className="h-4 w-4 text-emerald-500" />Offers</span>
                                <strong className="font-semibold text-ink">{offers}</strong>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-xl border border-line bg-surface-subdued p-5">
                        <BriefcaseBusiness className="h-5 w-5 text-ink-subdued" />
                        <h2 className="mt-3 text-sm font-semibold text-ink">Keep your history useful</h2>
                        <p className="mt-1 text-sm leading-6 text-ink-subdued">Update an application after every call, interview, or recruiter message to keep this timeline accurate.</p>
                    </section>
                </aside>
            </div>
        </main>
    );
}