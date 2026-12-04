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
            <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-5 text-center text-sm text-slate-500">
                No activity yet.
            </div>
        );
    }

    return (
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">

            <div className="border-b border-slate-100 px-5 py-4">
                <h3 className="text-base font-semibold text-slate-900">
                    Activity history
                </h3>
            </div>

            <ul className="divide-y divide-slate-100">
                {items
                    .slice()
                    .reverse()
                    .map((item) => (
                        <li key={item.id} className="flex gap-3 px-5 py-4 transition hover:bg-slate-50/70">

                            {/* Icon */}
                            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-600 ring-1 ring-inset ring-indigo-600/20">
                                {getActivityLabel(item.type).slice(0, 1)}
                            </div>

                            <div className="min-w-0 flex-1">

                                {/* Header */}
                                <div className="flex items-center justify-between gap-3">
                                    <p className="text-sm font-semibold text-slate-900">
                                        {getActivityLabel(item.type)}
                                    </p>

                                    <span className="shrink-0 text-xs font-medium text-slate-400">
                                        {formatDate(item.createdAt)}
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="mt-1 text-sm text-slate-600">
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
                                                    className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2"
                                                >
                                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                                                        {getFieldLabel(change.field)}
                                                    </p>

                                                    <div className="mt-1 flex items-center gap-2 text-sm">
                                                        <span className="text-slate-500 line-through decoration-slate-300">
                                                            {change.from || "—"}
                                                        </span>

                                                        <span className="text-slate-300">
                                                            →
                                                        </span>

                                                        <span className="font-medium text-slate-900">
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