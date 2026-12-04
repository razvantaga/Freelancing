/**
 * ActivityHistory Component - Timeline of application changes
 * 
 * Displays a chronological log of all changes made to a job application including:
 * - Application creation
 * - Field updates with before/after values
 * - Status changes
 * 
 * Features:
 * - Reverse chronological order (newest first)
 * - Formatted timestamps for each activity
 * - Detailed change tracking (shows which field changed and old/new values)
 * - Activity type icons and labels
 * - Empty state message when no activity exists
 * 
 * SUGGESTION: Add filtering by activity type (show only status changes, updates, etc.)
 * SUGGESTION: Add ability to export activity log as CSV or PDF
 * SUGGESTION: Show user who made changes if multiple users can edit
 * SUGGESTION: Add undo functionality for recent changes
 */

const formatDate = (value) => {
    if (!value) return "—";

    return new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(new Date(value));
};

const getActivityLabel = (type) => {
    switch (type) {
        case "created":
            return "Created";

        case "updated":
            return "Updated";

        case "status_changed":
            return "Status changed";

        default:
            return "Activity";
    }
};

const getActivityText = (item) => {
    switch (item.type) {
        case "created":
            return "Application was created.";

        case "updated":
            return "Application details were updated.";

        case "status_changed":
            return `Status changed from ${item.from} to ${item.to}.`;

        default:
            return "Activity recorded.";
    }
};

const getFieldLabel = (field) => {
    switch (field) {
        case "position":
            return "Position";

        case "company":
            return "Company";

        case "location":
            return "Location";

        case "workType":
            return "Work type";

        case "salary":
            return "Salary";

        case "jobUrl":
            return "Job URL";

        case "notes":
            return "Notes";

        default:
            return field;
    }
};

export default function ActivityHistory({ activity = [] }) {
    const items = Array.isArray(activity) ? activity : [];

    if (!items.length) {
        return (
            <div className="mt-5 rounded-lg border border-dashed border-line-strong/50 p-5 text-center text-[13px] text-ink-subdued">
                No activity yet.
            </div>
        );
    }

    return (
        <div className="mt-5 overflow-hidden rounded-lg border border-line">

            <div className="border-b border-line bg-surface-subdued px-4 py-2.5">
                <h3 className="text-[13px] font-semibold text-ink">
                    Activity history
                </h3>
            </div>

            <ul className="divide-y divide-line">
                {items
                    .slice()
                    .reverse()
                    .map((item) => (
                        <li key={item.id} className="flex gap-3 px-4 py-3 transition hover:bg-surface-hover">

                            {/* Icon */}
                            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-active text-xs font-semibold text-ink-subdued">
                                {getActivityLabel(item.type).slice(0, 1)}
                            </div>

                            <div className="min-w-0 flex-1">

                                {/* Header */}
                                <div className="flex items-center justify-between gap-3">
                                    <p className="text-[13px] font-semibold text-ink">
                                        {getActivityLabel(item.type)}
                                    </p>

                                    <span className="shrink-0 text-xs text-ink-subdued">
                                        {formatDate(item.createdAt)}
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="mt-0.5 text-[13px] text-ink-subdued">
                                    {getActivityText(item)}
                                </p>

                                {/* Changes */}
                                {item.type === "updated" &&
                                    Array.isArray(item.changes) &&
                                    item.changes.length > 0 && (
                                        <div className="mt-3 space-y-2">
                                            {item.changes.map((change, index) => (
                                                <div
                                                    key={`${change.field}-${index}`}
                                                    className="rounded-lg bg-surface-subdued px-3 py-2"
                                                >
                                                    <p className="text-xs font-medium text-ink-subdued">
                                                        {getFieldLabel(change.field)}
                                                    </p>

                                                    <div className="mt-1 flex items-center gap-2 text-[13px]">
                                                        <span className="text-ink-subdued line-through decoration-line-strong">
                                                            {change.from || "—"}
                                                        </span>

                                                        <span className="text-ink-disabled">
                                                            →
                                                        </span>

                                                        <span className="font-medium text-ink">
                                                            {change.to || "—"}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                            </div>
                        </li>
                    ))}
            </ul>
        </div>
    );
}