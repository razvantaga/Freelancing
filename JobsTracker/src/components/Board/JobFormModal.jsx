import { useEffect, useState } from "react";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

/**
 * JobFormModal Component - Create/Edit job application form
 * 
 * Modal dialog for adding new or editing existing job applications.
 * Handles:
 * - Job details input (company, position, location, work type)
 * - Salary information (min, max, currency, period)
 * - Priority and tags management
 * - Status and interview date tracking
 * - Form validation and error handling
 * - Auto-save to localStorage on submit
 * 
 * Features:
 * - Pre-populated form when editing existing jobs
 * - Form reset for creating new applications
 * - Comma-separated tag input (max 6 tags)
 * - Work type normalization
 * 
 * SUGGESTION: Add job description/notes field for interview details or observations
 * SUGGESTION: Include company URL field and link to company website
 * SUGGESTION: Add salary negotiability checkbox
 * SUGGESTION: Include contact person name and email fields
 * SUGGESTION: Show real-time form validation with inline error messages
 */

const normalizeWorkType = (value) => {
    const normalized = String(value || "").trim().toLowerCase();

    if (normalized === "onsite" || normalized === "on-site" || normalized === "on site") {
        return "On-site";
    }

    if (normalized === "hybrid") {
        return "Hybrid";
    }

    return "Remote";
};

const normalizeLocationType = (value) => {
    const normalized = String(value || "").trim().toLowerCase();

    if (normalized === "on-site" || normalized === "on site" || normalized === "onsite") {
        return "onsite";
    }

    if (normalized === "hybrid") {
        return "hybrid";
    }

    return "remote";
};

const parseTags = (value) => {
    return (value || "")
        .split(",")
        .map(tag => tag.trim())
        .filter(Boolean)
        .slice(0, 6);
};

const buildSalary = (formData) => {
    const min = formData.salaryMin === "" ? null : Number(formData.salaryMin);
    const max = formData.salaryMax === "" ? null : Number(formData.salaryMax);

    return {
        min: Number.isFinite(min) ? min : null,
        max: Number.isFinite(max) ? max : null,
        currency: formData.salaryCurrency || "USD",
        period: formData.salaryPeriod || "year"
    };
};

const getInitialFormData = (jobApplication) => ({
    position: jobApplication?.position ?? "",
    company: jobApplication?.company?.name ?? "",
    location: jobApplication?.location?.city ?? "",
    workType: normalizeWorkType(jobApplication?.location?.type ?? "Remote"),
    salaryMin: jobApplication?.salary?.min ?? "",
    salaryMax: jobApplication?.salary?.max ?? "",
    salaryCurrency: jobApplication?.salary?.currency ?? "USD",
    salaryPeriod: jobApplication?.salary?.period ?? "year",
    jobUrl: jobApplication?.jobUrl ?? "",
    priority: jobApplication?.priority ?? "medium",
    tags: Array.isArray(jobApplication?.tags) ? jobApplication.tags.join(", ") : "",
    notes: jobApplication?.notes ?? ""
});

export default function JobFormModal({ setFormModal, isEditing, setJobs, jobApplication }) {
    const [errors, setErrors] = useState({});
    const [formData, setFormData] = useState(() => getInitialFormData(jobApplication));

    useEffect(() => {
        setFormData(getInitialFormData(jobApplication));
    }, [jobApplication, isEditing]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: validateField(name, value)
        }));
    };

    const validateField = (name, value) => {
        const val = String(value || "").trim();

        switch (name) {
            case "position":
                if (!val) return "Position is required.";
                return "";
            case "company":
                if (!val) return "Company is required.";
                return "";
            case "location":
                if (!val) return "Location is required.";
                return "";
            case "workType":
                if (!val) return "Work type is required.";
                return "";
            case "jobUrl":
                if (!val) return "Job URL is required.";
                return "";
            case "priority":
                if (!val) return "Priority is required.";
                return "";
            case "notes":
                if (!val) return "Notes are required.";
                return "";
            default:
                return "";
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        const now = new Date().toISOString();
        const parsedTags = parseTags(formData.tags);

        Object.keys(formData).forEach(field => {
            const error = validateField(field, formData[field]);

            if (error) {
                newErrors[field] = error;
            }
        });

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            const firstError = Object.keys(newErrors)[0];
            document.getElementById(firstError)?.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }

        const normalizedSalary = buildSalary(formData);
        const normalizedLocation = {
            type: normalizeLocationType(formData.workType),
            city: formData.location ? formData.location.trim() : null,
            country: jobApplication?.location?.country ?? null,
        };

        if (isEditing) {
            setJobs(prevItems =>
                prevItems.map(item => {
                    if (item.id !== jobApplication.id) {
                        return item;
                    }

                    const changes = [];

                    const compareValue = (field, from, to) => {
                        if (from !== to) {
                            changes.push({ field, from, to });
                        }
                    };

                    compareValue("position", item.position, formData.position.trim());
                    compareValue("company", item.company?.name, formData.company.trim());
                    compareValue("location", item.location?.city ?? null, normalizedLocation.city);
                    compareValue("priority", item.priority ?? "medium", formData.priority);
                    compareValue("jobUrl", item.jobUrl, formData.jobUrl.trim());
                    compareValue("notes", item.notes, formData.notes.trim());

                    if (JSON.stringify(item.tags || []) !== JSON.stringify(parsedTags)) {
                        changes.push({
                            field: "tags",
                            from: (item.tags || []).join(", ") || "—",
                            to: parsedTags.join(", ") || "—"
                        });
                    }

                    const activity = [...(item.activity || [])];

                    if (changes.length > 0) {
                        activity.push({
                            id: crypto.randomUUID(),
                            type: "updated",
                            changes,
                            createdAt: now
                        });
                    }

                    return {
                        ...item,
                        position: formData.position.trim(),
                        company: {
                            ...item.company,
                            name: formData.company.trim(),
                        },
                        location: {
                            ...item.location,
                            ...normalizedLocation,
                        },
                        salary: normalizedSalary,
                        jobUrl: formData.jobUrl.trim(),
                        notes: formData.notes.trim(),
                        priority: formData.priority,
                        tags: parsedTags,
                        updatedAt: now,
                        activity
                    };
                })
            );

            toast.success("Application updated successfully.");
        } else {
            const newItem = {
                id: crypto.randomUUID(),
                position: formData.position.trim(),
                status: "applied",
                company: {
                    name: formData.company.trim(),
                    website: null,
                    logo: null,
                },
                location: {
                    type: normalizeLocationType(formData.workType),
                    city: formData.location ? formData.location.trim() : null,
                    country: null,
                },
                salary: normalizedSalary,
                source: "Manual entry",
                jobUrl: formData.jobUrl.trim(),
                appliedAt: now,
                stageStartedAt: now,
                daysInStage: 0,
                priority: formData.priority,
                tags: parsedTags,
                nextAction: null,
                notes: formData.notes.trim(),
                contacts: [],
                interviews: [],
                activity: [
                    {
                        id: crypto.randomUUID(),
                        type: "created",
                        jobName: formData.position.trim(),
                        updatedStatus: formData.status,
                        createdAt: now
                    }
                ],
                createdAt: now,
                updatedAt: now
            };

            setJobs(jobs => [...jobs, newItem]);
            toast.success("Application added successfully.");
        }

        setFormModal(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm" onClick={() => setFormModal(false)}>
            <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-slate-900/5" onClick={event => event.stopPropagation()} >
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-6 py-4">
                    <div>
                        <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                            {isEditing ? "Edit application" : "Add application"}
                        </h2>

                        <p className="mt-0.5 text-sm text-slate-500">
                            {isEditing ? "Update the details of this application." : "Add a new job application to your board."}
                        </p>
                    </div>

                    <button type="button" onClick={() => setFormModal(false)} className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40" aria-label="Close modal" > ✕ </button>
                </div>

                <form onSubmit={(e) => handleSubmit(e)}>
                    <div className="max-h-[70vh] space-y-5 overflow-y-auto px-6 py-5">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="position" className="mb-1.5 block text-sm font-medium text-slate-700">Job position</label>
                                <input id="position" name="position" type="text" value={formData.position} onChange={handleChange} placeholder="Frontend Developer"
                                    className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4 ${errors.position ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10"}`}
                                />
                                {errors.position && (<div className="mt-1.5 text-xs font-medium text-rose-600">{errors.position}</div>)}
                            </div>

                            <div>
                                <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-slate-700">Company</label>
                                <input id="company" name="company" type="text" value={formData.company} onChange={handleChange} placeholder="Google"
                                    className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4 ${errors.company ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10"}`}
                                />
                                {errors.company && (<div className="mt-1.5 text-xs font-medium text-rose-600">{errors.company}</div>)}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="location" className="mb-1.5 block text-sm font-medium text-slate-700">Location</label>
                                <input id="location" name="location" type="text" value={formData.location} onChange={handleChange} placeholder="Bucharest, Romania"
                                    className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4 ${errors.location ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10"}`}
                                />
                                {errors.location && (<div className="mt-1.5 text-xs font-medium text-rose-600">{errors.location}</div>)}
                            </div>

                            <div>
                                <label htmlFor="workType" className="mb-1.5 block text-sm font-medium text-slate-700">Work type</label>
                                <select id="workType" name="workType" value={formData.workType} onChange={handleChange}
                                    className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-4 ${errors.workType ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10"}`}
                                >
                                    <option value="Remote">Remote</option>
                                    <option value="Hybrid">Hybrid</option>
                                    <option value="On-site">On-site</option>
                                </select>
                                {errors.workType && (<div className="mt-1.5 text-xs font-medium text-rose-600">{errors.workType}</div>)}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="salaryMin" className="mb-1.5 block text-sm font-medium text-slate-700">Min salary</label>
                                <input id="salaryMin" name="salaryMin" type="number" min="0" value={formData.salaryMin} onChange={handleChange} placeholder="65000"
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                                />
                            </div>

                            <div>
                                <label htmlFor="salaryMax" className="mb-1.5 block text-sm font-medium text-slate-700">Max salary</label>
                                <input id="salaryMax" name="salaryMax" type="number" min="0" value={formData.salaryMax} onChange={handleChange} placeholder="85000"
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                                />
                            </div>

                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="priority" className="mb-1.5 block text-sm font-medium text-slate-700">Priority</label>
                                <select id="priority" name="priority" value={formData.priority} onChange={handleChange}
                                    className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-4 ${errors.priority ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10"}`}
                                >
                                    <option value="high">High</option>
                                    <option value="medium">Medium</option>
                                    <option value="low">Low</option>
                                </select>
                                {errors.priority && (<div className="mt-1.5 text-xs font-medium text-rose-600">{errors.priority}</div>)}
                            </div>
                            {/* <div>
                                <label htmlFor="status" className="mb-1.5 block text-sm font-medium text-slate-700">Status</label>
                                <select id="status" name="status" value={formData.status} onChange={handleChange}
                                    className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 ${errors.status ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"}`}
                                >
                                    <option value="applied">Applied</option>
                                    <option value="interviewing">Interviewing</option>
                                    <option value="offer">Offer</option>
                                    <option value="rejected">Rejected</option>
                                </select>
                                {errors.status && (<div className="mt-1 text-xs font-medium text-red-500">{errors.status}</div>)}
                            </div> */}

                            <div>
                                <label htmlFor="salaryCurrency" className="mb-1.5 block text-sm font-medium text-slate-700">Currency</label>
                                <select id="salaryCurrency" name="salaryCurrency" value={formData.salaryCurrency} onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                                >
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="GBP">GBP</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="tags" className="mb-1.5 block text-sm font-medium text-slate-700">Tags</label>
                            <input id="tags" name="tags" type="text" value={formData.tags} onChange={handleChange} placeholder="React, TypeScript, Design"
                                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                            />
                        </div>

                        <div>
                            <label htmlFor="jobUrl" className="mb-1.5 block text-sm font-medium text-slate-700">Job posting URL</label>
                            <input id="jobUrl" name="jobUrl" type="url" value={formData.jobUrl} onChange={handleChange} placeholder="https://company.com/jobs/..."
                                className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4 ${errors.jobUrl ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10"}`}
                            />
                            {errors.jobUrl && (<div className="mt-1.5 text-xs font-medium text-rose-600">{errors.jobUrl}</div>)}
                        </div>

                        <div>
                            <label htmlFor="notes" className="mb-1.5 block text-sm font-medium text-slate-700">Notes</label>
                            <textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} rows="4" placeholder="Add notes about this application..."
                                className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4 ${errors.notes ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10"}`}
                            />
                            {errors.notes && (<div className="mt-1.5 text-xs font-medium text-rose-600">{errors.notes}</div>)}
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 rounded-b-2xl border-t border-slate-100 bg-slate-50/60 px-6 py-4">
                        <button type="button" onClick={() => setFormModal(false)} className="inline-flex h-10 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40">
                            Cancel
                        </button>

                        <button type="submit" className="inline-flex h-10 items-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40">
                            {isEditing ? "Save changes" : "Add application"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

