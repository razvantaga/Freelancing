import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { tabConfig } from "../../utils/tabConfig";

const navigation = [
    {
        label: "Dashboard",
        icon: (
            <>
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
            </>
        ),
    },
    {
        label: "Invoices",
        icon: (
            <>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                <path d="M14 2v6h6M9 13h6M9 17h6" />
            </>
        ),
    },
    {
        label: "Clients",
        icon: (
            <>
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </>
        ),
    },
    {
        label: "Payments",
        icon: (
            <>
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <path d="M2 10h20" />
            </>
        ),
    },
    {
        label: "Reports",
        icon: (
            <>
                <path d="M3 3v18h18" />
                <path d="m19 9-5 5-4-4-3 3" />
            </>
        ),
    },
    {
        label: "Expenses",
        icon: (
            <>
                <path d="M4 4h16v16H4z" />
                <path d="M8 8h8M8 12h5M8 16h3" />
                <path d="M16 12v.01" />
            </>
        ),
    },
];

const workspaceNavigation = [
    {
        label: "History",
        icon: (
            <>
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5M12 7v5l3 2" />
            </>
        ),
    },
    {
        label: "Settings",
        icon: (
            <>
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15.1a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1.08 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1.08 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </>
        ),
    },
];

export default function Sidebar({ isOpen = false, onClose }) {
    useEffect(() => {
        if (!isOpen) return undefined;

        const closeOnEscape = (event) => {
            if (event.key === "Escape") onClose?.();
        };

        document.addEventListener("keydown", closeOnEscape);
        return () => document.removeEventListener("keydown", closeOnEscape);
    }, [isOpen, onClose]);



    const linkClasses = (isActive) =>
        `group relative flex w-full items-center gap-3 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] transition ${isActive ? "bg-white/10 text-white" : "text-zinc-300 hover:bg-white/5 hover:text-white"}`;

    const iconClasses = (isActive) =>
        `flex h-8 w-8 shrink-0 items-center justify-center transition ${isActive ? "text-orange-300" : "text-zinc-400 group-hover:text-white"}`;

    const renderLink = (item) => {
        const path = tabConfig[item.label].path;

        return (
            <NavLink
                to={`/${path}`}
                end
                className={({ isActive }) => linkClasses(isActive)}
                key={item.label}
                onClick={() => onClose?.()}
            >
                {({ isActive }) => (
                    <>
                        {isActive && (
                            <span
                                aria-hidden="true"
                                className="absolute -left-3 top-1/2 h-6 w-px -translate-y-1/2 bg-orange-300"
                            />
                        )}

                        <span className={iconClasses(isActive)}>
                            <svg
                                aria-hidden="true"
                                className="h-[18px] w-[18px]"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                {item.icon}
                            </svg>
                        </span>

                        <span>{item.label}</span>
                    </>
                )}
            </NavLink>
        );
    };

    return (
        <>
            {/* Mobile overlay, closes the drawer on click */}
            <div
                aria-hidden="true"
                className={`fixed inset-0 z-30 bg-black/40 transition-opacity lg:hidden ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
                onClick={() => onClose?.()}
            />

            <aside
                id="app-sidebar"
                className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-zinc-900 text-white transition-transform duration-200 dark:bg-zinc-950 dark:border-r dark:border-zinc-800 lg:translate-x-0 ${isOpen ? "translate-x-0 shadow-xl shadow-black/30" : "-translate-x-full"}`}
            >
                <div className="flex h-18 shrink-0 items-center justify-between gap-3 border-b border-white/10 px-5">
                    <NavLink to="/dashboard" aria-label="Folio home" className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center bg-orange-600 text-white">
                            <svg
                                aria-hidden="true"
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M5 19V5h14M5 12h10" />
                                <path d="M15 12v7" />
                            </svg>
                        </span>
                        <span className="leading-tight">
                            <span className="block font-serif text-2xl font-medium text-white">Folio</span>
                            <span className="block text-[11px] font-medium text-zinc-400">CRM workspace</span>
                        </span>
                    </NavLink>
                    <button
                        type="button"
                        aria-label="Close menu"
                        className="inline-flex h-9 w-9 items-center justify-center text-zinc-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 lg:hidden"
                        onClick={() => onClose?.()}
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
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-3 py-5">
                    <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-zinc-500">Menu</p>
                    <nav aria-label="Main navigation" className="space-y-1">
                        {navigation.map(renderLink)}
                    </nav>

                    <p className="mt-7 px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                        Workspace
                    </p>
                    {workspaceNavigation.map(renderLink)}
                </div>

                <div className="shrink-0 border-t border-white/10 p-3">
                    <button className="flex w-full items-center gap-3 p-2 text-left transition hover:bg-white/5">
                        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-700 text-xs font-bold text-white">
                            AR
                            <span
                                aria-hidden="true"
                                className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-zinc-900 dark:ring-zinc-950"
                            />
                        </span>
                        <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-bold text-white">Alex Rivera</span>
                            <span className="mt-0.5 block truncate text-xs text-zinc-400">alex@folio.com</span>
                        </span>
                        <svg
                            aria-hidden="true"
                            className="h-4 w-4 text-zinc-500"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path d="m7 10 5 5 5-5" />
                        </svg>
                    </button>
                </div>
            </aside>
        </>
    );
}
