import { FiX } from "react-icons/fi";
import { APPLICATION_STATUS } from "../../lib/applicationStatus";
import { useApplications } from "../../lib/ApplicationsContext";

/**
 * PopupEvent Component - Details card for an interview selected in the calendar
 *
 * Shows the interview details and lets the user mark the application
 * as "offer" (accepted) or "rejected".
 *
 * Props:
 * - event: { app, interview } - the application and the selected interview
 * - setHoveredEvent: Sets the selected event (null closes the card)
 */
export default function PopupEvent({ event, setHoveredEvent }) {
    const { setJobApplications } = useApplications();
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
                    status: APPLICATION_STATUS.OFFER
                } : item
            ));
    }

    const handleRejected = () => {
        setHoveredEvent(null);
        setJobApplications(prevItems =>
            prevItems.map(item =>
                item.id === app.id ? {
                    ...item,
                    status: APPLICATION_STATUS.REJECTED
                } : item
            ));
    }

    return (
        <div
            className="popup-event absolute left-1/2 top-1/2 z-10 w-[min(22rem,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl bg-surface shadow-popover"
            role="status"
        >
            <div className="relative border-b border-line px-4 py-3.5">
                <div className="flex items-start gap-3 pr-6">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-active text-sm font-bold uppercase text-ink-subdued">
                        {app.company?.name?.charAt(0) || "C"}
                    </div>
                    <div className="min-w-0">
                        <span className="badge badge-magic">Upcoming interview</span>
                        <h3 className="mt-1.5 truncate text-sm font-semibold text-ink">{app.position}</h3>
                        <p className="truncate text-[13px] text-ink-subdued">{app.company?.name || "Company"}</p>
                    </div>
                </div>
                <button
                    type="button"
                    className="btn-plain absolute top-2.5 right-2.5"
                    aria-label="Close modal"
                    onClick={() => setHoveredEvent(null)}
                >
                    <FiX size={16} />
                </button>
            </div>

            <div className="grid grid-cols-2 gap-px bg-line">
                <Detail label="Type" value={interviewType} />
                <Detail label="Duration" value={`${interview.durationMinutes || 0} minutes`} />
                <Detail label="Date" value={interviewDate.toLocaleDateString()} />
                <Detail label="Time" value={interviewDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} />
            </div>

            {interview.notes && (
                <div className="border-t border-line px-4 py-3">
                    <p className="text-xs font-medium text-ink-subdued">Notes</p>
                    <p className="mt-1 text-[13px] leading-5 text-ink">{interview.notes}</p>
                </div>
            )}

            <div className="flex gap-2 border-t border-line px-4 py-3">
                <button
                    type="button"
                    className="btn btn-primary flex-1"
                    onClick={handleAccepted}
                >
                    Accepted
                </button>
                <button
                    type="button"
                    className="btn flex-1 text-critical"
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
        <div className="bg-surface px-4 py-3">
            <p className="text-xs font-medium text-ink-subdued">{label}</p>
            <p className="mt-0.5 text-[13px] font-semibold text-ink">{value}</p>
        </div>
    );
}