import { FiLayout, FiCalendar, FiRotateCcw, FiHelpCircle, FiX, FiSearch } from "react-icons/fi";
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
export default function Header({ applications, currentTab, setCurrentTab, canUndo, onUndo, onShowShortcuts, showShortcuts, onCloseShortcuts, onOpenCommandPalette }) {
    const active = applications.filter(app => app.status !== "rejected").length;
    const interviewing = applications.filter(app => app.status === "interviewing").length;
    const offers = applications.filter(app => app.status === "offer").length;
    const responded = applications.filter(app => app.status !== "applied").length;
    const responseRate = applications.length ? Math.round((responded / applications.length) * 100) : 0;

    return (
        <header className="mb-8">
            <div className="flex flex-col gap-6">
                {/* Header */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                            Jobs Tracker Simulator
                        </h1>

                        <p className="mt-1 max-w-xl text-sm text-slate-500">
                            Track every application from first click to final answer.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                        <ThemeToggle />
                        <button
                            type="button"
                            onClick={onOpenCommandPalette}
                            title="Open command palette (Ctrl/Cmd+K)"
                            className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                        >
                            <FiSearch size={16} />
                            Commands
                            <kbd className="hidden rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 sm:inline">Ctrl/⌘ K</kbd>
                        </button>
                        <button
                            type="button"
                            onClick={onUndo}
                            disabled={!canUndo}
                            title="Undo last change (Ctrl+Z)"
                            className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <FiRotateCcw size={16} />
                            Undo
                        </button>
                        <button
                            type="button"
                            onClick={onShowShortcuts}
                            title="View keyboard shortcuts (?)"
                            className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                        >
                            <FiHelpCircle size={16} />
                            Shortcuts
                        </button>
                    </div>
                </div>

                {/* Stats + Tabs */}
                <div className="flex flex-col gap-4 xl:flex-row xl:items-stretch">

                    {/* Stats */}
                    <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-4">
                        {/* Active */}
                        <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-slate-500">
                                    Active
                                </span>
                                <span className="h-2.5 w-2.5 rounded-full bg-sky-500 ring-4 ring-sky-100" />
                            </div>

                            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
                                {active}
                            </p>
                        </div>

                        {/* Interviewing */}
                        <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-slate-500">
                                    Interviewing
                                </span>
                                <span className="h-2.5 w-2.5 rounded-full bg-violet-500 ring-4 ring-violet-100" />
                            </div>

                            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
                                {interviewing}
                            </p>
                        </div>

                        {/* Offer */}
                        <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-slate-500">
                                    Offer
                                </span>
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
                            </div>

                            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
                                {offers}
                            </p>
                        </div>

                        {/* Response rate */}
                        <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-slate-500">
                                    Response rate
                                </span>
                                <span className="h-2.5 w-2.5 rounded-full bg-indigo-500 ring-4 ring-indigo-100" />
                            </div>

                            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
                                {responseRate}%
                            </p>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex shrink-0 items-center gap-1 self-start rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-sm xl:self-auto">
                        <button
                            type="button"
                            onClick={() => setCurrentTab("applications")}
                            className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${currentTab === "applications"
                                ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/20"
                                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                }`}
                        >
                            <FiLayout size={16} />
                            Board
                        </button>

                        <button
                            type="button"
                            onClick={() => setCurrentTab("calendar")}
                            className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${currentTab === "calendar"
                                ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/20"
                                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                }`}
                        >
                            <FiCalendar size={16} />
                            Calendar
                        </button>
                    </div>
                </div>
            </div>
            {showShortcuts && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
                    onClick={onCloseShortcuts}
                >
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="keyboard-shortcuts-title"
                        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-900/5"
                        onClick={event => event.stopPropagation()}
                    >
                        <div className="mb-5 flex items-center justify-between">
                            <h2 id="keyboard-shortcuts-title" className="text-lg font-semibold text-slate-900">Keyboard shortcuts</h2>
                            <button type="button" onClick={onCloseShortcuts} aria-label="Close shortcuts" className="cursor-pointer rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40">
                                <FiX size={18} />
                            </button>
                        </div>
                        <dl className="space-y-3 text-sm">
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

function ShortcutRow({ keys, description }) {
    return (
        <div className="flex items-center justify-between gap-4">
            <dt className="text-slate-600">{description}</dt>
            <dd><kbd className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-xs font-semibold text-slate-700 shadow-sm">{keys}</kbd></dd>
        </div>
    );
}
