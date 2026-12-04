import { FiMoreHorizontal, FiEye, FiEdit2, FiTrash2, FiClock, FiMapPin } from "react-icons/fi";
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
        high: "badge-critical",
        medium: "badge-attention",
        low: "badge-success",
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
            className={`card card-interactive group relative cursor-grab p-3 active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus ${isMenuOpen ? "z-20" : "z-0"}`}
        >
            <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-active text-xs font-bold uppercase text-ink-subdued" aria-hidden="true">
                        {job.company?.name?.charAt(0)}
                    </span>

                    <div className="min-w-0">
                        <h3 className="truncate text-[13px] font-semibold text-ink">
                            {job.position}
                        </h3>

                        <p className="mt-0.5 truncate text-xs text-ink-subdued">
                            {job.company.name}
                        </p>
                    </div>
                </div>

                <div className="relative">
                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            setIsMenuOpen(current => !current);
                        }}
                        className="btn-plain -mr-1 -mt-1 p-1"
                        aria-label="Application actions"
                    >
                        <FiMoreHorizontal size={16} />
                    </button>

                    {isMenuOpen && (
                        <div className="popover absolute right-0 top-7 z-20 w-40">
                            <button
                                type="button" className="menu-item"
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
                                type="button" className="menu-item"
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

                            <div className="my-1 h-px bg-line" aria-hidden="true" />

                            <button type="button" className="menu-item menu-item-critical"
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
                    <span className={`badge capitalize ${priorityClasses[job.priority] || ""}`}>
                        {job.priority}
                    </span>
                </div>
            )}

            {job.tags?.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                    {job.tags.slice(0, 3).map((tag) => (
                        <span key={`${job.id}-${tag}`} className="rounded-md border border-line px-1.5 py-px text-[11px] font-medium text-ink-subdued">
                            {tag}
                        </span>
                    ))}
                    {job.tags.length > 3 && (
                        <span className="rounded-md border border-line px-1.5 py-px text-[11px] font-medium text-ink-subdued">
                            +{job.tags.length - 3}
                        </span>
                    )}
                </div>
            )}

            <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
                <span className="inline-flex items-center gap-1 text-xs text-ink-subdued">
                    <FiClock size={12} aria-hidden="true" />
                    {daysInStage === 0
                        ? "Today"
                        : `${daysInStage} day${daysInStage !== 1 ? "s" : ""} in stage`
                    }
                </span>

                <span className="inline-flex items-center gap-1 text-xs font-medium capitalize text-ink-subdued">
                    <FiMapPin size={12} aria-hidden="true" />
                    {job.location?.type || "remote"}
                </span>
            </div>
        </article>
    );
}