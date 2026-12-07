import { useEffect, useMemo, useRef, useState } from "react"

import JobFormModal from "../Board/JobFormModal";
import ConfirmationModal from "../Board/confirmationModal";
import JobsList from "../Board/JobsList";
import Filters from "../Board/Filters";
import { toast } from 'react-toastify';
import { APPLICATION_STATUS } from "../../lib/applicationStatus";
import { useApplications } from "../../lib/ApplicationsContext";

/**
 * Board Component - Main application management view
 * 
 * Displays job applications in a kanban-style board with columns for each status.
 * Handles:
 * - CRUD operations (Create, Read, Update, Delete applications)
 * - Drag-and-drop to change application status
 * - Search and filtering (by text, priority, location)
 * - Sorting (newest, oldest, priority, A-Z)
 * - Auto-save to localStorage
 */
export default function Board({ shortcutAction, onShortcutHandled }) {
    const { jobApplications, setJobApplications } = useApplications();
    const [jobToDelete, setJobToDelete] = useState(null);
    const [jobApplication, setJobApplication] = useState(null);
    const [formModal, setFormModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("all");
    const [locationFilter, setLocationFilter] = useState("all");
    const [sortType, setSortType] = useState("newest");
    const searchInputRef = useRef(null);

    useEffect(() => {
        if (shortcutAction?.type === "new-application") {
            setJobApplication(null);
            setIsEditing(false);
            setFormModal(true);
            onShortcutHandled(shortcutAction.id);
        } else if (shortcutAction?.type === "search") {
            searchInputRef.current?.focus();
            onShortcutHandled(shortcutAction.id);
        }
    }, [shortcutAction, onShortcutHandled]);

    const sortJobs = (jobsItems, sortType) => {
        if (!sortType) return jobsItems;

        const list = [...jobsItems];

        const priorityOrder = {
            high: 1,
            medium: 2,
            low: 3,
        };

        const getApplicationDate = application => application.appliedAt || application.createdAt;

        const sorters = {
            manual: (a, b) => (a.order ?? 0) - (b.order ?? 0),

            newest: (a, b) => {
                const dateA = getApplicationDate(a);
                const dateB = getApplicationDate(b);

                if (!dateA && !dateB) return 0;
                if (!dateA) return 1;
                if (!dateB) return -1;

                return new Date(dateB) - new Date(dateA);
            },

            oldest: (a, b) => {
                const dateA = getApplicationDate(a);
                const dateB = getApplicationDate(b);

                if (!dateA && !dateB) return 0;
                if (!dateA) return 1;
                if (!dateB) return -1;

                return new Date(dateA) - new Date(dateB);
            },

            priority: (a, b) => {
                return (
                    (priorityOrder[a.priority] ?? Infinity) -
                    (priorityOrder[b.priority] ?? Infinity)
                );
            },

            position: (a, b) =>
                (a.position || "").localeCompare(b.position || ""),
        };

        return sorters[sortType]
            ? list.sort(sorters[sortType])
            : list;
    };

    function moveApplication(applicationId, nextStatus) {
        const now = new Date().toISOString();

        setJobApplications(currentApplications => currentApplications.map(application => {
            if (String(application.id) !== String(applicationId) || application.status === nextStatus) {
                return application;
            }

            return {
                ...application,
                status: nextStatus,
                stageStartedAt: now,
                daysInStage: 0,
                updatedAt: now,
                activity: [
                    ...(application.activity || []),
                    {
                        id: crypto.randomUUID(),
                        type: "status_changed",
                        jobName: application.position,
                        from: application.status,
                        updatedStatus: nextStatus,
                        to: nextStatus,
                        createdAt: now
                    }
                ]
            };
        }));
    }

    function reorderApplication(applicationId, targetId) {
        const draggedApplication = jobApplications.find(
            application => String(application.id) === String(applicationId)
        );
        const targetApplication = jobApplications.find(
            application => String(application.id) === String(targetId)
        );

        if (
            draggedApplication &&
            targetApplication &&
            draggedApplication.status === targetApplication.status &&
            String(draggedApplication.id) !== String(targetApplication.id)
        ) {
            setSortType("manual");
        }

        setJobApplications(currentApplications => {
            const draggedApplication = currentApplications.find(
                application => String(application.id) === String(applicationId)
            );

            const targetApplication = currentApplications.find(
                application => String(application.id) === String(targetId)
            );

            if (
                !draggedApplication ||
                !targetApplication ||
                draggedApplication.id === targetApplication.id ||
                draggedApplication.status !== targetApplication.status
            ) {
                return currentApplications;
            }

            const columnApplications = currentApplications
                .filter(application => application.status === draggedApplication.status)
                .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

            const oldIndex = columnApplications.findIndex(
                application => String(application.id) === String(applicationId)
            );

            const reorderedApplications = [...columnApplications];

            const [movedApplication] = reorderedApplications.splice(oldIndex, 1);
            const targetIndex = reorderedApplications.findIndex(
                application => String(application.id) === String(targetId)
            );
            reorderedApplications.splice(targetIndex, 0, movedApplication);

            const updatedOrder = new Map(
                reorderedApplications.map((application, index) => [
                    String(application.id),
                    index
                ])
            );

            return currentApplications.map(application => {
                const newOrder = updatedOrder.get(String(application.id));

                if (newOrder === undefined || application.order === newOrder) {
                    return application;
                }

                return {
                    ...application,
                    order: newOrder
                };
            });
        });
    }

    function confirmDelete() {
        setJobApplications(currentApplications => currentApplications.filter(application => application.id !== jobToDelete.id));
        setJobToDelete(null);
        toast.success("Application deleted successfully.");
    }

    const filteredJobs = jobApplications.filter((task) => {
        if (priorityFilter === "all") {
            return true;
        }

        return task.priority === priorityFilter;
    });

    const filteredLocationJobs = filteredJobs.filter((task) => {
        if (locationFilter === "all") {
            return true;
        }

        return task.location.type === locationFilter;
    });

    const filteredJobsSearch = filteredLocationJobs.filter((item) => item.position.toLowerCase().includes(searchQuery.toLowerCase()));

    const sortedContracts = useMemo(() => sortJobs(filteredJobsSearch, sortType), [filteredJobsSearch, sortType]);

    const applied = sortedContracts.filter(app => app.status === APPLICATION_STATUS.APPLIED);
    const interviewing = sortedContracts.filter(app => app.status === APPLICATION_STATUS.INTERVIEWING);
    const offers = sortedContracts.filter(app => app.status === APPLICATION_STATUS.OFFER);
    const rejected = sortedContracts.filter(app => app.status === APPLICATION_STATUS.REJECTED);

    return (
        <>
            <Filters searchInputRef={searchInputRef} setSearchQuery={setSearchQuery} setPriorityFilter={setPriorityFilter} setLocationFilter={setLocationFilter} sortType={sortType} setSortType={setSortType} />

            <main className="-mx-4 grid snap-x auto-cols-[minmax(280px,1fr)] grid-flow-col items-start gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8" aria-label="Job applications board">
                <JobsList name="Applied" status={APPLICATION_STATUS.APPLIED} statusClass="bg-sky-500" jobs={applied} onMove={moveApplication} onOrder={reorderApplication} setJobApplication={setJobApplication} setIsEditing={setIsEditing} setFormModal={setFormModal} onDelete={setJobToDelete} />
                <JobsList name="Interviewing" status={APPLICATION_STATUS.INTERVIEWING} statusClass="bg-violet-500" jobs={interviewing} onMove={moveApplication} onOrder={reorderApplication} setJobApplication={setJobApplication} setIsEditing={setIsEditing} setFormModal={setFormModal} onDelete={setJobToDelete} />
                <JobsList name="Offer" status={APPLICATION_STATUS.OFFER} statusClass="bg-emerald-500" jobs={offers} onMove={moveApplication} onOrder={reorderApplication} setJobApplication={setJobApplication} setIsEditing={setIsEditing} setFormModal={setFormModal} onDelete={setJobToDelete} />
                <JobsList name="Rejected" status={APPLICATION_STATUS.REJECTED} statusClass="bg-rose-500" jobs={rejected} onMove={moveApplication} onOrder={reorderApplication} setJobApplication={setJobApplication} setIsEditing={setIsEditing} setFormModal={setFormModal} onDelete={setJobToDelete} />
            </main>

            {formModal && <JobFormModal setFormModal={setFormModal} isEditing={isEditing} jobApplication={jobApplication} />}
            <ConfirmationModal
                isOpen={Boolean(jobToDelete)}
                onClose={() => setJobToDelete(null)}
                onConfirm={confirmDelete}
                message={jobToDelete ? `Delete the ${jobToDelete.position} application? This action cannot be undone.` : undefined}
            />
        </>
    );
}