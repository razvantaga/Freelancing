/**
 * Shape of one job application, as stored in localStorage and in applications.json.
 *
 * @typedef {Object} JobApplication
 * @property {string} id
 * @property {"applied" | "interviewing" | "offer" | "rejected"} status - one of APPLICATION_STATUS
 * @property {string} position
 * @property {{ name: string, website?: string | null, logo?: string | null }} company
 * @property {{ type: string, city?: string | null, country?: string | null }} location - type: remote / hybrid / onsite
 * @property {{ min?: number | null, max?: number | null, currency?: string, period?: string }} [salary]
 * @property {string} [source] - where the job was found (e.g. LinkedIn)
 * @property {string} [jobUrl]
 * @property {"high" | "medium" | "low"} [priority]
 * @property {string[]} [tags]
 * @property {string} [notes]
 * @property {{ type: string, date: string, completed: boolean }} [nextAction]
 * @property {{ name: string, role?: string, email?: string, linkedin?: string | null }[]} [contacts]
 * @property {Interview[]} [interviews]
 * @property {Object[]} [activity] - history entries shown by ActivityHistory
 * @property {string} [appliedAt] - ISO date
 * @property {string} [stageStartedAt] - ISO date
 * @property {number} [daysInStage]
 * @property {string} [createdAt] - ISO date
 * @property {string} [updatedAt] - ISO date
 * @property {number} [order] - position inside its Board column
 */

/**
 * @typedef {Object} Interview
 * @property {string} [id]
 * @property {string} [type] - interview type in the default data
 * @property {string} [interviewType] - interview type when added from the calendar form
 * @property {string} scheduledAt - ISO date
 * @property {number | string} durationMinutes
 * @property {string} status - e.g. "scheduled"
 * @property {string} [notes]
 */

export const APPLICATION_STATUS = Object.freeze({
    APPLIED: "applied",
    INTERVIEWING: "interviewing",
    OFFER: "offer",
    REJECTED: "rejected",
});

/**
 * Counts applications per status and derives the shared dashboard metrics.
 * - active: every application that was not rejected
 * - responded: every application that moved past "applied"
 *
 * @param {JobApplication[]} applications
 */
export function getStats(applications = []) {
    const list = Array.isArray(applications) ? applications : [];
    const countByStatus = status => list.filter(application => application.status === status).length;

    const total = list.length;
    const applied = countByStatus(APPLICATION_STATUS.APPLIED);
    const interviewing = countByStatus(APPLICATION_STATUS.INTERVIEWING);
    const offer = countByStatus(APPLICATION_STATUS.OFFER);
    const rejected = countByStatus(APPLICATION_STATUS.REJECTED);
    const active = list.filter(application => application.status !== APPLICATION_STATUS.REJECTED).length;
    const responded = list.filter(application => application.status !== APPLICATION_STATUS.APPLIED).length;
    const responseRate = total ? Math.round((responded / total) * 100) : 0;

    return { total, active, applied, interviewing, offer, rejected, responded, responseRate };
}