import { FiMoreVertical, FiEye, FiEdit2, FiTrash2 } from "react-icons/fi";
import { useState } from "react";

/**
 * Job Card Component
 * 
 * Individual job application card displayed on the Board.
 * Features:
 * - Company and position title
 * - Priority badge (high/medium/low)
 * - Tags display (limited to 3 with overflow counter)
 * - Days spent in current stage
 * - Location type (remote/hybrid/onsite)
 * - Action menu (View, Edit, Delete)
 * - Drag-and-drop support to move between columns
 * 
 * Props:
 * - job: Job application object
 * - onDragStart: Drag handler for moving cards
 * - onView/onDelete: Action handlers
 * 
 * SUGGESTION: Add a visual indicator showing time to response (e.g., "Waiting 7 days")
 * SUGGESTION: Display an application deadline if available
 * SUGGESTION: Add a quick status indicator or mini-timeline icon
 */
export default function Job({ job, onDragStart, onDrop, onView, setJobApplication, setIsEditing, setFormModal, onDelete }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const daysInStage = Math.floor(
        (Date.now() - new Date(job.stageStartedAt).getTime()) /
        (1000 * 60 * 60 * 24)
    );

    const priorityClasses = {
        high: "bg-rose-50 text-rose-700 ring-rose-600/20",
        medium: "bg-amber-50 text-amber-700 ring-amber-600/20",
        low: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    };

    const handleDelete = () => {
        setIsMenuOpen(false);
        onDelete(job);
    };

    return (
        <article
            draggable="true"
            onDragStart={onDragStart}
            onDrop={onDrop}
            tabIndex="0"
            aria-label={`Drag ${job.position} application`}
            className={`group relative cursor-grab rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${isMenuOpen ? "z-20" : "z-0"}`}
        >
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                        {job.position}
                    </h3>

                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                        {job.company.name}
                    </p>
                </div>

                <div className="relative">
                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            setIsMenuOpen(current => !current);
                        }}
                        className="-mr-1 -mt-1 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                        aria-label="Application actions"
                    >
                        <FiMoreVertical size={16} />
                    </button>

                    {isMenuOpen && (
                        <div className="absolute right-0 top-8 z-20 w-40 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-lg ring-1 ring-slate-900/5">
                            <button
                                type="button" className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
                                onClick={() => {
                                    setJobApplication(job);
                                    onView(job);
                                    setIsMenuOpen(false);
                                }}
                            >
                                <FiEye size={14} />
                                View
                            </button>

                            <button
                                type="button" className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
                                onClick={() => {
                                    setIsMenuOpen(false);
                                    setJobApplication(job);
                                    setIsEditing(true);
                                    setFormModal(true);
                                }}
                            >
                                <FiEdit2 size={14} />
                                Edit
                            </button>

                            <button type="button" className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-600 transition hover:bg-rose-50 hover:text-rose-700"
                                onClick={handleDelete}
                            >
                                <FiTrash2 size={14} />
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {job.priority && (
                <div className="mt-3 flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${priorityClasses[job.priority] || "bg-slate-50 text-slate-700 ring-slate-600/20"}`}>
                        {job.priority}
                    </span>
                </div>
            )}

            {job.tags?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                    {job.tags.slice(0, 3).map((tag) => (
                        <span key={`${job.id}-${tag}`} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                            {tag}
                        </span>
                    ))}
                    {job.tags.length > 3 && (
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
                            +{job.tags.length - 3}
                        </span>
                    )}
                </div>
            )}

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-xs text-slate-500">
                    {daysInStage === 0
                        ? "Today"
                        : `${daysInStage} day${daysInStage !== 1 ? "s" : ""} in stage`
                    }
                </span>

                <span className="text-xs font-medium capitalize text-slate-500">
                    {job.location?.type || "remote"}
                </span>
            </div>
        </article>
    );
}