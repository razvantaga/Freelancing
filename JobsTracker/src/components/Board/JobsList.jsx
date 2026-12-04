import Job from "./Job";
import { useState } from "react";
import JobDetailsModal from "./JobDetailsModal";

/**
 * JobsList Component - Status column for the kanban board
 * 
 * Represents a single column in the kanban board (Applied, Interviewing, Offer, Rejected).
 * Handles:
 * - Displaying jobs filtered by status
 * - Drag-and-drop zone for moving cards between columns
 * - Visual feedback (highlight on drag over)
 * - Job count display
 * - Viewing job details
 * 
 * Props:
 * - name: Column header name
 * - status: Status identifier (e.g., 'applied', 'interviewing')
 * - statusClass: Tailwind class for status indicator color
 * - jobs: Array of job applications for this status
 * - onMove: Handler to move job to different status
 * 
 * SUGGESTION: Add ability to collapse/expand columns to save screen space
 * SUGGESTION: Show empty state tips when column is empty (e.g., "Drag here to move")
 */
export default function JobsList({ name, status, statusClass, jobs, onMove, onOrder, setJobApplication, setIsEditing, setFormModal, onDelete }) {
    const [isDragOver, setIsDragOver] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);

    function handleDrop(event) {
        event.preventDefault();
        const applicationId = event.dataTransfer.getData("text/plain");

        if (applicationId) {
            onMove(applicationId, status);
        }

        setIsDragOver(false);
    }

    function handleJobDrop(event, targetId) {
        event.preventDefault();
        event.stopPropagation();

        const applicationId = event.dataTransfer.getData("text/plain");
        if (applicationId && applicationId !== String(targetId)) {
            onOrder(applicationId, targetId);
            onMove(applicationId, status);
        }

        setIsDragOver(false);
    }

    return (
        <>
            <section
                onDragOver={event => {
                    event.preventDefault();
                    event.dataTransfer.dropEffect = "move";
                    setIsDragOver(true);
                }}
                onDragLeave={event => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                        setIsDragOver(false);
                    }
                }}
                onDrop={handleDrop}
                className={`max-h-max snap-start rounded-xl bg-column transition-shadow ${isDragOver ? "shadow-[inset_0_0_0_2px_var(--color-focus)]" : ""}`}
            >

                <div className="px-3 pb-1 pt-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className={`h-2 w-2 rounded-full ${statusClass}`}></span>
                            <h2 className="text-[13px] font-semibold text-ink"> {name} </h2>
                            <span className="badge px-1.5"> {jobs.length} </span>
                        </div>
                    </div>
                </div>

                <div className="space-y-2 p-2">
                    {jobs.map(job => <Job key={job.id} job={job} setJobApplication={setJobApplication} setIsEditing={setIsEditing} setFormModal={setFormModal} onDelete={onDelete} onView={(selectedJob) => setSelectedJob(selectedJob)} onDrop={event => handleJobDrop(event, job.id)} onDragStart={event => {
                        event.dataTransfer.effectAllowed = "move";
                        event.dataTransfer.setData("text/plain", String(job.id));
                    }} />)}
                    {jobs.length === 0 && (
                        <div className="rounded-lg border border-dashed border-line-strong/50 px-3 py-8 text-center text-xs font-medium text-ink-subdued">
                            Drop applications here
                        </div>
                    )}
                </div>
            </section>

            <JobDetailsModal job={selectedJob} onClose={() => setSelectedJob(null)} />
        </>

    )
}