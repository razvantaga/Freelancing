export default function PopupEvent({ event, setHoveredEvent, setJobApplications }) {
    console.log("event", event);

    const { app, interview } = event;
    const interviewDate = new Date(interview.scheduledAt);
    const interviewTypeValue = interview.interviewType || interview.type;
    const interviewType = interviewTypeValue
        ? interviewTypeValue.replace(/(^|\s)\S/g, character => character.toUpperCase())
        : "Not specified";

    const handleAccepted = () => {
        setHoveredEvent(null);
        setJobApplications(prevItems =>
            prevItems.map(item =>
                item.id === app.id ? {
                    ...item,
                    status: "offer"
                } : item
            ));
    }

    const handleRejected = () => {
        setHoveredEvent(null);
        setJobApplications(prevItems =>
            prevItems.map(item =>
                item.id === app.id ? {
                    ...item,
                    status: "rejected"
                } : item
            ));
    }

    return (
        <div
            className="popup-event absolute left-1/2 top-1/2 z-10 w-[min(22rem,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-slate-900/5"
            role="status"
        >
            <div className="border-b border-slate-100 px-5 py-4">
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-sm font-semibold text-indigo-700">
                        {app.company?.name?.charAt(0) || "C"}
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Upcoming interview</p>
                        <h3 className="mt-1 truncate text-base font-semibold text-slate-900">{app.position}</h3>
                        <p className="truncate text-sm text-slate-500">{app.company?.name || "Company"}</p>
                    </div>
                </div>
                <button
                    type="button"
                    className="cursor-pointer absolute top-0 right-2 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                    aria-label="Close modal"
                    onClick={() => setHoveredEvent(null)}
                >
                    ✕
                </button>
            </div>

            <div className="grid grid-cols-2 gap-3 px-5 py-4">
                <Detail label="Type" value={interviewType} />
                <Detail label="Duration" value={`${interview.durationMinutes || 0} minutes`} />
                <Detail label="Date" value={interviewDate.toLocaleDateString()} />
                <Detail label="Time" value={interviewDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} />
            </div>

            {interview.notes && (
                <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Notes</p>
                    <p className="mt-1.5 text-sm leading-5 text-slate-600">{interview.notes}</p>
                </div>
            )}

            <div className="flex gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-4">
                <button
                    type="button"
                    className="h-10 flex-1 cursor-pointer rounded-xl bg-emerald-600 px-4 text-center text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
                    onClick={handleAccepted}
                >
                    Accepted
                </button>
                <button
                    type="button"
                    className="h-10 flex-1 cursor-pointer rounded-xl border border-slate-200 bg-white px-4 text-center text-sm font-semibold text-rose-600 shadow-sm transition hover:bg-rose-50 hover:border-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/40"
                    onClick={handleRejected}
                >
                    Rejected
                </button>
            </div>
        </div>
    );
}

function Detail({ label, value }) {
    return (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
        </div>
    );
}