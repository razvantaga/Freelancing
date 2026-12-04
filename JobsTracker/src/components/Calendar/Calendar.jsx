import { useEffect, useState } from "react";
import CalendarSide from "./CalendarSide";
import CalendarEvent from "./CalendarEvent";
import PopupEvent from "./PopupEvent";

/**
 * Calendar Component - Timeline view of job applications
 * 
 * Displays:
 * - Interactive calendar view with navigation
 * - Job applications plotted by interview dates
 * - Current month/year header
 * - Day selection capability
 * - Visual highlighting of today and event dates
 * 
 * Features:
 * - Navigation between months (prev/next buttons)
 * - Shows previous month's trailing days
 * - Displays interview dates and application milestones
 * 
 * SUGGESTION: Add ability to click on dates to see all applications scheduled that day
 * SUGGESTION: Show color-coded indicators for different application statuses on the calendar -- bifat
 * SUGGESTION: Add mini calendar on the side for quick month navigation
 * SUGGESTION: Display upcoming interviews and key deadlines in a sidebar -- bifat
 * SUGGESTION: Add reminder notifications for upcoming interviews
 */
export default function Calendar({ jobApplications, setJobApplications, shortcutAction, onShortcutHandled }) {
    const [addEventModalOpen, setAddEventModalOpen] = useState(false);
    const [hoveredEvent, setHoveredEvent] = useState(null);

    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);

    useEffect(() => {
        if (shortcutAction?.type === "new-event") {
            setAddEventModalOpen(true);
            onShortcutHandled(shortcutAction.id);
        }
    }, [shortcutAction, onShortcutHandled]);

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const monthLabel = currentDate.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
    });

    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInMonth = Array.from(
        { length: totalDaysInMonth },
        (_, i) => new Date(year, month, i + 1)
    );

    const firstDayIndex = new Date(year, month, 1).getDay();
    const startOffset = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

    const prevMonthEnd = new Date(year, month, 0).getDate();
    const prevMonthDays = Array.from({ length: startOffset }, (_, i) => {
        return prevMonthEnd - startOffset + 1 + i;
    });

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const handleDateClick = (date) => {
        setSelectedDate(date);
    };

    const isToday = (date) => {
        const today = new Date();
        return (
            date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear()
        );
    };


    return (
        <div className="max-w-full mx-auto  ">
            <div className="card overflow-hidden lg:grid lg:grid-cols-12">

                <div className="lg:col-span-9 p-4 sm:p-5">

                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
                        <div>
                            <h2 className="text-lg font-bold tracking-tight text-ink">{monthLabel}</h2>
                        </div>
                        <div className="flex items-center gap-2">
                            <button type="button" onClick={handlePrevMonth} aria-label="Previous month" className="btn btn-icon">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                            </button>
                            <button type="button" onClick={() => setCurrentDate(new Date())} className="btn">
                                Today
                            </button>
                            <button type="button" onClick={handleNextMonth} aria-label="Next month" className="btn btn-icon">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                            </button>
                            <button type="button" className="btn ml-2"
                                onClick={() => setAddEventModalOpen(true)}>
                                + Add Event
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-px text-center text-xs font-semibold text-ink-subdued my-3">
                        <div>Lun</div>
                        <div>Mar</div>
                        <div>Mie</div>
                        <div>Joi</div>
                        <div>Vin</div>
                        <div>Sâm</div>
                        <div>Dum</div>
                    </div>

                    <div className="grid grid-cols-7 gap-px bg-line border border-line rounded-lg overflow-hidden text-[13px]">
                        {prevMonthDays.map((day, idx) => (
                            <div key={`prev-${idx}`} className="bg-surface-subdued min-h-27.5 p-2 font-medium text-ink-disabled select-none">
                                {day}
                            </div>
                        ))}

                        {daysInMonth.map((date) => {
                            const dayNumber = date.getDate();
                            const dayOfWeek = date.getDay();
                            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
                            const currentToday = isToday(date);
                            const isSelected = selectedDate && selectedDate.toDateString() === date.toDateString();

                            const eventsToday = jobApplications?.flatMap((app) =>
                                (app.interviews || [])
                                    .filter((interview) => {
                                        const interviewDate = new Date(interview.scheduledAt);

                                        return (
                                            interviewDate.getDate() === date.getDate() &&
                                            interviewDate.getMonth() === date.getMonth() &&
                                            interviewDate.getFullYear() === date.getFullYear()
                                        );
                                    })
                                    .map((interview) => ({ app, interview }))
                            ) || [];


                            let cellClass = "min-h-[110px] p-2 transition flex flex-col justify-between cursor-pointer ";
                            if (currentToday) {
                                cellClass += "bg-surface hover:bg-surface-hover";
                            } else if (isSelected) {
                                cellClass += "bg-surface-active shadow-[inset_0_0_0_2px_var(--color-focus)]";
                            } else if (isWeekend) {
                                cellClass += "bg-surface-subdued hover:bg-surface-hover";
                            } else {
                                cellClass += "bg-surface hover:bg-surface-hover";
                            }

                            return (
                                <div
                                    key={date.toISOString()}
                                    className={cellClass}
                                    onClick={() => handleDateClick(date)}
                                >
                                    <span className={`font-medium ${currentToday ? "font-semibold text-canvas bg-ink rounded-full w-6 h-6 flex items-center justify-center" : isWeekend ? "text-ink-subdued" : "text-ink"}`}>
                                        {dayNumber}
                                    </span>

                                    <div className="space-y-1 mt-2">
                                        {eventsToday.map(({ app, interview }, index) => {
                                            console.log("app", app);
                                            console.log("interview", interview);

                                            return (<div
                                                key={`${app.id}-${interview.scheduledAt}-${index}`}
                                                className={`badge block w-full truncate rounded-md px-1.5 py-0.5 text-[11px] transition hover:brightness-95 ${app.status === 'offer' ? "badge-success" : app.status === 'rejected' ? "badge-critical" : "badge-magic"}`}
                                                title={app.company?.name || app.position}
                                                onClick={() => setHoveredEvent({ app, interview })}
                                            >
                                                {app.company?.name || "Company"} - {app.position}
                                            </div>)
                                        })}
                                    </div>
                                </div>
                            );
                        })}

                    </div>
                </div>

                <CalendarSide jobApplications={jobApplications} />
                {hoveredEvent && <PopupEvent event={hoveredEvent} setHoveredEvent={setHoveredEvent} setJobApplications={setJobApplications} />}

                {addEventModalOpen && <CalendarEvent setAddEventModalOpen={setAddEventModalOpen} jobApplications={jobApplications} setJobApplications={setJobApplications} />}

            </div>
        </div >
    );
}