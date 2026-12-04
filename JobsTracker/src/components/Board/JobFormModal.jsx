import { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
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
        <div className="overlay z-50 flex items-center justify-center p-4" onClick={() => setFormModal(false)}>
            <div className="modal max-w-2xl" onClick={event => event.stopPropagation()} >
                <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
                    <div>
                        <h2 className="text-base font-semibold text-ink">
                            {isEditing ? "Edit application" : "Add application"}
                        </h2>

                        <p className="mt-0.5 text-[13px] text-ink-subdued">
                            {isEditing ? "Update the details of this application." : "Add a new job application to your board."}
                        </p>
                    </div>

                    <button type="button" onClick={() => setFormModal(false)} className="btn-plain" aria-label="Close modal" ><FiX size={16} /></button>
                </div>

                <form onSubmit={(e) => handleSubmit(e)}>
                    <div className="max-h-[70vh] space-y-4 overflow-y-auto px-5 py-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="position" className="field-label">Job position</label>
                                <input id="position" name="position" type="text" value={formData.position} onChange={handleChange} placeholder="Frontend Developer"
                                    className={`input ${errors.position ? "input-error" : ""}`}
                                />
                                {errors.position && (<div className="field-error">{errors.position}</div>)}
                            </div>

                            <div>
                                <label htmlFor="company" className="field-label">Company</label>
                                <input id="company" name="company" type="text" value={formData.company} onChange={handleChange} placeholder="Google"
                                    className={`input ${errors.company ? "input-error" : ""}`}
                                />
                                {errors.company && (<div className="field-error">{errors.company}</div>)}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="location" className="field-label">Location</label>
                                <input id="location" name="location" type="text" value={formData.location} onChange={handleChange} placeholder="Bucharest, Romania"
                                    className={`input ${errors.location ? "input-error" : ""}`}
                                />
                                {errors.location && (<div className="field-error">{errors.location}</div>)}
                            </div>

                            <div>
                                <label htmlFor="workType" className="field-label">Work type</label>
                                <select id="workType" name="workType" value={formData.workType} onChange={handleChange}
                                    className={`input ${errors.workType ? "input-error" : ""}`}
                                >
                                    <option value="Remote">Remote</option>
                                    <option value="Hybrid">Hybrid</option>
                                    <option value="On-site">On-site</option>
                                </select>
                                {errors.workType && (<div className="field-error">{errors.workType}</div>)}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="salaryMin" className="field-label">Min salary</label>
                                <input id="salaryMin" name="salaryMin" type="number" min="0" value={formData.salaryMin} onChange={handleChange} placeholder="65000"
                                    className="input"
                                />
                            </div>

                            <div>
                                <label htmlFor="salaryMax" className="field-label">Max salary</label>
                                <input id="salaryMax" name="salaryMax" type="number" min="0" value={formData.salaryMax} onChange={handleChange} placeholder="85000"
                                    className="input"
                                />
                            </div>

                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="priority" className="field-label">Priority</label>
                                <select id="priority" name="priority" value={formData.priority} onChange={handleChange}
                                    className={`input ${errors.priority ? "input-error" : ""}`}
                                >
                                    <option value="high">High</option>
                                    <option value="medium">Medium</option>
                                    <option value="low">Low</option>
                                </select>
                                {errors.priority && (<div className="field-error">{errors.priority}</div>)}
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
                                <label htmlFor="salaryCurrency" className="field-label">Currency</label>
                                <select id="salaryCurrency" name="salaryCurrency" value={formData.salaryCurrency} onChange={handleChange}
                                    className="input"
                                >
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="GBP">GBP</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="tags" className="field-label">Tags</label>
                            <input id="tags" name="tags" type="text" value={formData.tags} onChange={handleChange} placeholder="React, TypeScript, Design"
                                className="input"
                            />
                        </div>

                        <div>
                            <label htmlFor="jobUrl" className="field-label">Job posting URL</label>
                            <input id="jobUrl" name="jobUrl" type="url" value={formData.jobUrl} onChange={handleChange} placeholder="https://company.com/jobs/..."
                                className={`input ${errors.jobUrl ? "input-error" : ""}`}
                            />
                            {errors.jobUrl && (<div className="field-error">{errors.jobUrl}</div>)}
                        </div>

                        <div>
                            <label htmlFor="notes" className="field-label">Notes</label>
                            <textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} rows="4" placeholder="Add notes about this application..."
                                className={`input ${errors.notes ? "input-error" : ""}`}
                            />
                            {errors.notes && (<div className="field-error">{errors.notes}</div>)}
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 border-t border-line px-5 py-3">
                        <button type="button" onClick={() => setFormModal(false)} className="btn">
                            Cancel
                        </button>

                        <button type="submit" className="btn btn-primary">
                            {isEditing ? "Save changes" : "Add application"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

