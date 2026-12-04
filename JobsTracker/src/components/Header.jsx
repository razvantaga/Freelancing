import { FiLayout, FiCalendar, FiRotateCcw, FiHelpCircle, FiX, FiSearch, FiBriefcase, FiPlus } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";

/**
 * Header Component
 *
 * Displays:
 * - Application title and description
 * - Key stats: Active apps, Interviewing, Offers, Response Rate
 * - Tab navigation buttons (Board/Calendar)
 *
 * Props:
 * - applications: Array of job application objects
 * - currentTab: Current active tab ('applications' or 'calendar')
 * - setCurrentTab: Function to switch between tabs
 *
 * SUGGESTION: Add a statistics card for total applications submitted and success rate.
 * SUGGESTION: Consider adding a progress indicator showing the application funnel flow.
 */
export default function Header({ applications, currentTab, setCurrentTab, canUndo, onUndo, onShowShortcuts, showShortcuts, onCloseShortcuts, onOpenCommandPalette, onAddApplication, onScheduleInterview }) {
    const active = applications.filter(app => app.status !== "rejected").length;
    const interviewing = applications.filter(app => app.status === "interviewing").length;
    const offers = applications.filter(app => app.status === "offer").length;
    const responded = applications.filter(app => app.status !== "applied").length;
    const responseRate = applications.length ? Math.round((responded / applications.length) * 100) : 0;

    return (
        <header>
            {/* Top bar */}
            <div className="sticky top-0 z-40 bg-topbar">
                <div className="mx-auto flex h-14 max-w-[1600px] items-center gap-3 px-4 sm:px-6 lg:px-8">
                    <div className="flex shrink-0 items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#1a1a1a]">
                            <FiBriefcase size={16} aria-hidden="true" />
                        </span>
                        <span className="hidden text-sm font-semibold text-white sm:inline">Jobs Tracker</span>
                    </div>

                    <div className="flex flex-1 justify-center">
                        <button
                            type="button"
                            onClick={onOpenCommandPalette}
                            title="Open command palette (Ctrl/Cmd+K)"
                            className="topbar-search"
                        >
                            <FiSearch size={15} aria-hidden="true" />
                            <span className="flex-1 truncate text-left">Search or run a command</span>
                            <kbd className="hidden rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#e3e3e3] sm:inline">Ctrl/⌘ K</kbd>
                        </button>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                        <ThemeToggle className="topbar-btn" />
                        <button
                            type="button"
                            onClick={onShowShortcuts}
                            title="View keyboard shortcuts (?)"
                            aria-label="View keyboard shortcuts (?)"
                            className="topbar-btn"
                        >
                            <FiHelpCircle size={17} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-[1600px] px-4 pt-6 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-5">
                    {/* Header */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-xl font-bold tracking-tight text-ink">
                                Jobs Tracker Simulator
                            </h1>

                            <p className="mt-0.5 max-w-xl text-[13px] text-ink-subdued">
                                Track every application from first click to final answer.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                            <button
                                type="button"
                                onClick={onUndo}
                                disabled={!canUndo}
                                title="Undo last change (Ctrl+Z)"
                                className="btn"
                            >
                                <FiRotateCcw size={14} aria-hidden="true" />
                                Undo
                            </button>
                            {currentTab === "calendar" ? (
                                <button type="button" onClick={onScheduleInterview} className="btn btn-primary">
                                    <FiPlus size={15} aria-hidden="true" />
                                    Schedule interview
                                </button>
                            ) : (
                                <button type="button" onClick={onAddApplication} className="btn btn-primary">
                                    <FiPlus size={15} aria-hidden="true" />
                                    Add application
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Stats + Tabs */}
                    <div className="flex flex-col gap-5">

                        {/* Stats */}
                        <dl className="card grid grid-cols-2 sm:grid-cols-4">
                            {/* Active */}
                            <StatCell label="Active" value={active} dotClass="bg-sky-500" className="" />

                            {/* Interviewing */}
                            <StatCell label="Interviewing" value={interviewing} dotClass="bg-violet-500" className="border-l border-line" />

                            {/* Offer */}
                            <StatCell label="Offer" value={offers} dotClass="bg-emerald-500" className="border-t border-line sm:border-t-0 sm:border-l" />

                            {/* Response rate */}
                            <StatCell label="Response rate" value={`${responseRate}%`} dotClass="bg-neutral-400" className="border-l border-t border-line sm:border-t-0" />
                        </dl>

                        {/* Tabs */}
                        <nav aria-label="Views" className="flex items-center gap-1 border-b border-line">
                            <button
                                type="button"
                                onClick={() => setCurrentTab("applications")}
                                aria-current={currentTab === "applications" ? "page" : undefined}
                                className={`tab ${currentTab === "applications" ? "tab-active" : ""}`}
                            >
                                <FiLayout size={15} aria-hidden="true" />
                                Board
                            </button>

                            <button
                                type="button"
                                onClick={() => setCurrentTab("calendar")}
                                aria-current={currentTab === "calendar" ? "page" : undefined}
                                className={`tab ${currentTab === "calendar" ? "tab-active" : ""}`}
                            >
                                <FiCalendar size={15} aria-hidden="true" />
                                Calendar
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
            {showShortcuts && (
                <div
                    className="overlay z-50 flex items-center justify-center p-4"
                    onClick={onCloseShortcuts}
                >
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="keyboard-shortcuts-title"
                        className="w-full max-w-md overflow-hidden rounded-xl bg-surface shadow-popover"
                        onClick={event => event.stopPropagation()}
                    >
                        <div className="flex items-center justify-between border-b border-line px-4 py-3">
                            <h2 id="keyboard-shortcuts-title" className="text-sm font-semibold text-ink">Keyboard shortcuts</h2>
                            <button type="button" onClick={onCloseShortcuts} aria-label="Close shortcuts" className="btn-plain">
                                <FiX size={16} />
                            </button>
                        </div>
                        <dl className="divide-y divide-line px-4 py-1 text-[13px]">
                            <ShortcutRow keys="N" description="Add an application" />
                            <ShortcutRow keys="E" description="Schedule an interview" />
                            <ShortcutRow keys="/" description="Focus application search" />
                            <ShortcutRow keys="1" description="Open the Board" />
                            <ShortcutRow keys="2" description="Open the Calendar" />
                            <ShortcutRow keys="Ctrl / Cmd + Z" description="Undo the last change" />
                            <ShortcutRow keys="?" description="Show this shortcuts list" />
                            <ShortcutRow keys="Esc" description="Close this list" />
                        </dl>
                    </section>
                </div>
            )}
        </header>
    );
}

function StatCell({ label, value, dotClass, className }) {
    return (
        <div className={`px-5 py-4 ${className}`}>
            <dt className="flex items-center gap-2 text-[13px] font-medium text-ink-subdued">
                <span className={`h-2 w-2 rounded-full ${dotClass}`} aria-hidden="true" />
                {label}
            </dt>
            <dd className="mt-1.5 text-2xl font-bold tracking-tight text-ink">
                {value}
            </dd>
        </div>
    );
}

function ShortcutRow({ keys, description }) {
    return (
        <div className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-ink-subdued">{description}</dt>
            <dd><kbd className="kbd">{keys}</kbd></dd>
        </div>
    );
}
