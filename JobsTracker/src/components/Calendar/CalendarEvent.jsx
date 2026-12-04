import { useState } from "react";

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
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm" onClick={() => setAddEventModalOpen(false)}>
                <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-slate-900/5" onClick={event => event.stopPropagation()} >
                    <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900">
                                Schedule Interview
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Schedule an interview for a job application.
                            </p>
                        </div>

                        <button type="button" onClick={() => setAddEventModalOpen(false)} className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40" aria-label="Close modal" > ✕ </button>
                    </div>

                    <form onSubmit={(e) => handleSubmit(e)}>
                        <div className="max-h-[70vh] space-y-5 overflow-y-auto px-6 py-5">
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="selectedJob" className="mb-1.5 block text-sm font-medium text-slate-700">Job application</label>
                                    <select id="selectedJob" name="selectedJob" onChange={handleChange}
                                        className={`h-10 w-full rounded-xl border bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-4 ${errors.selectedJob ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10"}`}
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
                                    {errors.selectedJob && (<div className="mt-1 text-xs font-medium text-rose-600">{errors.selectedJob}</div>)}
                                </div>


                                <div>
                                    <label htmlFor="interviewType" className="mb-1.5 block text-sm font-medium text-slate-700">Interview type</label>
                                    <select id="interviewType" name="interviewType" onChange={handleChange}
                                        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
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
                                    <label htmlFor="scheduledAt" className="mb-1.5 block text-sm font-medium text-slate-700">Interview date</label>
                                    <div className="relative">
                                        <div className="pointer-events-none absolute inset-y-0 inset-s-0 flex items-center ps-3">
                                            <svg className="w-4 h-4 text-slate-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z" /></svg>
                                        </div>
                                        <input
                                            id="scheduledAt"
                                            name="scheduledAt"
                                            type="date"
                                            value={formData.scheduledAt}
                                            onChange={handleChange}
                                            className={`block h-10 w-full rounded-xl border bg-white ps-9 pe-3 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-4 ${errors.scheduledAt ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10"}`}
                                        />
                                    </div>
                                    {errors.scheduledAt && (<div className="mt-1 text-xs font-medium text-rose-600">{errors.scheduledAt}</div>)}
                                </div>

                                <div>
                                    <label htmlFor="durationMinutes" className="mb-1.5 block text-sm font-medium text-slate-700">Duration</label>
                                    <div className="relative">
                                        <input
                                            id="durationMinutes"
                                            name="durationMinutes"
                                            type="number"
                                            min="15"
                                            step="15"
                                            value={formData.durationMinutes}
                                            onChange={handleChange}
                                            className={`block h-10 w-full rounded-xl border bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm outline-none transition focus:ring-4 ${errors.durationMinutes ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10"}`}
                                            placeholder="30"
                                        />
                                    </div>
                                    <div className="mt-1 text-xs text-slate-500">minutes</div>
                                    {errors.durationMinutes && (<div className="mt-1 text-xs font-medium text-rose-600">{errors.durationMinutes}</div>)}
                                </div>
                            </div>


                            <div>
                                <label htmlFor="notes" className="mb-1.5 block text-sm font-medium text-slate-700">Notes</label>
                                <textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} rows="4" placeholder="Add notes about this application..."
                                    className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4 ${errors.notes ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10"}`}
                                />
                                {errors.notes && (<div className="mt-1 text-xs font-medium text-rose-600">{errors.notes}</div>)}
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 rounded-b-2xl border-t border-slate-100 bg-slate-50/60 px-6 py-4">
                            <button type="button" onClick={() => setAddEventModalOpen(false)} className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40">
                                Cancel
                            </button>

                            <button type="submit" className="h-10 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40">
                                Schedule Interviews
                            </button>
                        </div>
                    </form>
                </div >
            </div >
        </>
    );
}