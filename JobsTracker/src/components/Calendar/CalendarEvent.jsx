import { useState } from "react";
import { FiX } from "react-icons/fi";

export default function CalendarEvent({ setAddEventModalOpen, jobApplications, setJobApplications }) {
    const [errors, setErrors] = useState({});
    const [formData, setFormData] = useState({
        selectedJob: "",
        interviewType: "",
        scheduledAt: "",
        durationMinutes: 30,
        notes: "",
    });
    const appliedJobs = jobApplications.filter((item) => item.status === "applied" || item.status === "interviewing");

    const validateField = (name, value) => {
        const val = String(value || "").trim();

        switch (name) {
            case "status":
                if (!val) return "Status is required.";
                return "";
            case "interviewType":
                if (!val) return "Interview type is required.";
                return "";
            case "scheduledAt":
                if (!val) return "Date is required.";
                return "";
            case "durationMinutes":
                if (!value || Number(value) <= 0) return "Duration must be greater than 0.";
                return "";
            default:
                return "";
        }
    };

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

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};

        Object.keys(formData).forEach((key) => {
            const error = validateField(key, formData[key]);
            if (error) newErrors[key] = error;
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        if (jobApplications.filter((item) => item.id === formData.selectedJob).length === 0) {
            setErrors(prev => ({
                ...prev,
                selectedJob: "Selected job application does not exist."
            }));
            return;
        }

        const newSchedule = {
            jobId: formData.selectedJob,
            interviewType: formData.interviewType,
            scheduledAt: formData.scheduledAt,
            durationMinutes: formData.durationMinutes,
            notes: formData.notes,
            status: "scheduled"
        }

        const updatedApplications = jobApplications.map((job) => {
            if (job.id === formData.selectedJob) {
                return {
                    ...job,
                    status: "interviewing",
                    interviews: [...(job.interviews || []), newSchedule]
                };
            }
            return job;
        });

        console.log("Form submitted successfully:", formData);
        setJobApplications(updatedApplications);
        setAddEventModalOpen(false);
    }

    return (
        <>
            <div className="overlay z-50 flex items-center justify-center p-4" onClick={() => setAddEventModalOpen(false)}>
                <div className="modal max-w-2xl" onClick={event => event.stopPropagation()} >
                    <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                        <div>
                            <h2 className="text-base font-semibold text-ink">
                                Schedule Interview
                            </h2>

                            <p className="mt-0.5 text-[13px] text-ink-subdued">
                                Schedule an interview for a job application.
                            </p>
                        </div>

                        <button type="button" onClick={() => setAddEventModalOpen(false)} className="btn-plain" aria-label="Close modal" ><FiX size={16} /></button>
                    </div>

                    <form onSubmit={(e) => handleSubmit(e)}>
                        <div className="max-h-[70vh] space-y-4 overflow-y-auto px-5 py-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="selectedJob" className="field-label">Job application</label>
                                    <select id="selectedJob" name="selectedJob" onChange={handleChange}
                                        className={`input ${errors.selectedJob ? "input-error" : ""}`}
                                    >
                                        {appliedJobs.length > 0 ? (
                                            <>
                                                <option value="">Select a job</option>
                                                {appliedJobs.map((job) => (
                                                    <option key={job.id} value={job.id}>{job.position} at {job.company?.name}</option>
                                                ))}
                                            </>
                                        ) : (
                                            <option value="">No applied jobs available</option>
                                        )}
                                    </select>
                                    {errors.selectedJob && (<div className="field-error">{errors.selectedJob}</div>)}
                                </div>


                                <div>
                                    <label htmlFor="interviewType" className="field-label">Interview type</label>
                                    <select id="interviewType" name="interviewType" onChange={handleChange}
                                        className="input"
                                    >
                                        <option value="">Select an interview type</option>
                                        <option value="technical">Technical interview</option>
                                        <option value="manager">With the manager</option>
                                        <option value="teamleader">With the team leader</option>
                                    </select>
                                </div>
                            </div>


                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.6fr_0.8fr]">
                                <div>
                                    <label htmlFor="scheduledAt" className="field-label">Interview date</label>
                                    <div className="relative">
                                        <div className="pointer-events-none absolute inset-y-0 inset-s-0 flex items-center ps-3">
                                            <svg className="w-4 h-4 text-ink-subdued" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z" /></svg>
                                        </div>
                                        <input
                                            id="scheduledAt"
                                            name="scheduledAt"
                                            type="date"
                                            value={formData.scheduledAt}
                                            onChange={handleChange}
                                            className={`input block ps-9 ${errors.scheduledAt ? "input-error" : ""}`}
                                        />
                                    </div>
                                    {errors.scheduledAt && (<div className="field-error">{errors.scheduledAt}</div>)}
                                </div>

                                <div>
                                    <label htmlFor="durationMinutes" className="field-label">Duration</label>
                                    <div className="relative">
                                        <input
                                            id="durationMinutes"
                                            name="durationMinutes"
                                            type="number"
                                            min="15"
                                            step="15"
                                            value={formData.durationMinutes}
                                            onChange={handleChange}
                                            className={`input block ${errors.durationMinutes ? "input-error" : ""}`}
                                            placeholder="30"
                                        />
                                    </div>
                                    <div className="mt-1 text-xs text-ink-subdued">minutes</div>
                                    {errors.durationMinutes && (<div className="field-error">{errors.durationMinutes}</div>)}
                                </div>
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
                            <button type="button" onClick={() => setAddEventModalOpen(false)} className="btn">
                                Cancel
                            </button>

                            <button type="submit" className="btn btn-primary">
                                Schedule Interviews
                            </button>
                        </div>
                    </form>
                </div >
            </div >
        </>
    );
}