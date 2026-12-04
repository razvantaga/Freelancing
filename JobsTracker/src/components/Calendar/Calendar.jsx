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
            <div className="lg:grid lg:grid-cols-12 lg:gap-x-8 rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">

                <div className="lg:col-span-9 p-6">

                    <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                        <div>
                            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{monthLabel}</h2>
                        </div>
                        <div className="flex items-center space-x-2">
                            <button type="button" onClick={handlePrevMonth} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                            </button>
                            <button type="button" onClick={() => setCurrentDate(new Date())} className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40">
                                Today
                            </button>
                            <button type="button" onClick={handleNextMonth} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                            </button>
                            <button type="button" className="ml-4 h-10 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                                onClick={() => setAddEventModalOpen(true)}>
                                + Add Event
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-px text-center text-xs font-medium text-slate-500 uppercase tracking-wide my-4">
                        <div>Lun</div>
                        <div>Mar</div>
                        <div>Mie</div>
                        <div>Joi</div>
                        <div>Vin</div>
                        <div>Sâm</div>
                        <div>Dum</div>
                    </div>

                    <div className="grid grid-cols-7 gap-px bg-slate-100 border border-slate-200/80 rounded-xl overflow-hidden text-sm">
                        {prevMonthDays.map((day, idx) => (
                            <div key={`prev-${idx}`} className="bg-slate-50 min-h-27.5 p-2 font-medium text-slate-300 select-none">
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
                                cellClass += "bg-white ring-1 ring-inset ring-indigo-200 hover:bg-slate-50";
                            } else if (isSelected) {
                                cellClass += "bg-indigo-50 ring-1 ring-inset ring-indigo-300";
                            } else if (isWeekend) {
                                cellClass += "bg-slate-50 hover:bg-slate-100";
                            } else {
                                cellClass += "bg-white hover:bg-slate-50";
                            }

                            return (
                                <div
                                    key={date.toISOString()}
                                    className={cellClass}
                                    onClick={() => handleDateClick(date)}
                                >
                                    <span className={`font-medium ${currentToday ? "font-semibold text-white bg-indigo-600 rounded-full w-7 h-7 flex items-center justify-center shadow-sm shadow-indigo-600/30" : isWeekend ? "text-slate-500" : "text-slate-700"}`}>
                                        {dayNumber}
                                    </span>

                                    <div className="space-y-1 mt-2">
                                        {eventsToday.map(({ app, interview }, index) => {
                                            console.log("app", app);
                                            console.log("interview", interview);

                                            return (<div
                                                key={`${app.id}-${interview.scheduledAt}-${index}`}
                                                className={`rounded-md border-l-2 px-1.5 py-1 text-xs font-medium truncate transition ${app.status === 'offer' ? "bg-emerald-50 border-emerald-500 text-emerald-700 hover:bg-emerald-100" : app.status === 'rejected' ? "bg-rose-50 border-rose-500 text-rose-700 hover:bg-rose-100" : "bg-violet-50 border-violet-500 text-violet-700 hover:bg-violet-100"}`}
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