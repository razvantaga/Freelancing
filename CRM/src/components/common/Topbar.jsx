import Search from "../header/Search";
import Info from "../header/Info";
import Notifications from "../header/Notifications";

export default function Topbar({ activeTab, isSidebarOpen = false, onMenuClick }) {

    return (
        <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white">
            <div className="mx-auto flex h-18 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
                <button
                    type="button"
                    aria-label="Open menu"
                    aria-controls="app-sidebar"
                    aria-expanded={isSidebarOpen}
                    className="-ml-1 inline-flex h-10 w-10 shrink-0 items-center justify-center text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 lg:hidden"
                    onClick={() => onMenuClick?.()}
                >
                    <svg
                        aria-hidden="true"
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                    >
                        <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>

                <div className="min-w-0 flex-1">
                    <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 sm:flex">
                        <span>Workspace</span>
                        <svg
                            aria-hidden="true"
                            className="h-3.5 w-3.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path d="m9 18 6-6-6-6" />
                        </svg>
                        <span className="text-zinc-700 dark:text-zinc-300">{activeTab}</span>
                    </nav>
                    <p className="truncate font-serif text-lg font-medium text-zinc-900 dark:text-white sm:mt-0.5">{activeTab}</p>
                </div>

                {/* search */}
                <div className="hidden shrink-0 sm:block">
                    <Search />
                </div>

                <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                    {/* info */}
                    <Info />

                    {/* notification */}
                    <Notifications />

                    <span className="mx-1 hidden h-6 w-px bg-zinc-200 dark:bg-white/15 sm:block" />

                    {/* account */}
                    <button
                        type="button"
                        aria-label="Account menu"
                        className="flex items-center gap-2.5 p-1 transition hover:bg-zinc-100 dark:hover:bg-white/10 sm:pr-3"
                    >
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white">
                            AR
                        </span>
                        <span className="hidden text-left leading-tight xl:block">
                            <span className="block text-sm font-bold text-zinc-900 dark:text-white">Alex Rivera</span>
                            <span className="block text-[11px] text-zinc-500 dark:text-zinc-400">Owner</span>
                        </span>
                    </button>
                </div>
            </div>
        </header>
    );
}
