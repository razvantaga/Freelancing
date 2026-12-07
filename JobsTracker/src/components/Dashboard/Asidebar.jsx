import { LayoutDashboard, BarChart3, Briefcase, Bell, Settings, LogOut } from "lucide-react";

// 1. Structură de date pentru link-uri (ușor de întreținut)
const navigation = [
    { name: "Dashboard", page: "dashboard", href: "#", icon: LayoutDashboard, current: true },
    { name: "Analytics", page: "analytics", href: "#", icon: BarChart3, current: false },
    { name: "Applications", page: "applications", href: "#", icon: Briefcase, current: false },
    { name: "Activity", page: "activity", href: "#", icon: Bell, current: false },
];

/**
 * Asidebar Component - Dashboard side navigation
 *
 * Props:
 * - activeTab: Id of the selected tab
 * - setActiveTab: Changes the selected tab
 */
export default function Asidebar({ activeTab, setActiveTab }) {

    const changeTabHandle = (e, tabName) => {
        e.preventDefault();
        setActiveTab(tabName);
    }

    return (
        // Folosim <aside> semantic și flexbox pentru a împinge footer-ul în jos
        <aside className="flex flex-col justify-between w-64 shrink-0 min-h-screen bg-column border-r border-line p-4 text-ink-subdued">

            {/* Zona de sus: Brand / Logo */}
            <div>
                <div className="flex items-center gap-3 pb-8 pt-2 px-2">
                    <div className="bg-topbar p-2 rounded-lg text-white">
                        <Briefcase className="h-6 w-6" />
                    </div>
                    <h1 className="text-lg font-semibold tracking-tight text-ink font-sans">
                        Job Tracker
                    </h1>
                </div>

                {/* Navigația principală */}
                <nav className="space-y-1">
                    <ul>
                        {navigation.map((item) => (
                            <li key={item.name}>
                                <a
                                    href={item.href}
                                    aria-current={item.current ? "page" : undefined}
                                    onClick={(e) => changeTabHandle(e, item.page)}
                                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors duration-200 group no-underline focus-visible:outline-2 focus-visible:outline-focus
                    ${item.page === activeTab
                                            ? "bg-surface text-ink shadow-card"
                                            : "text-ink-subdued hover:bg-surface-hover hover:text-ink"
                                        }`}
                                >
                                    <item.icon
                                        className={`h-5 w-5 shrink-0 transition-colors
                      ${item.page === activeTab ? "text-ink-subdued" : "text-ink-subdued group-hover:text-ink"}`}
                                        aria-hidden="true"
                                    />
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* Zona de jos: Profilul și Setările */}
            <div className="border-t border-line pt-4 space-y-2">
                <a
                    href="#"
                    className="group flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-semibold text-ink-subdued hover:bg-surface-hover hover:text-ink transition-colors no-underline focus-visible:outline-2 focus-visible:outline-focus"
                >
                    <Settings className="h-5 w-5 text-ink-subdued group-hover:text-ink" />
                    Settings
                </a>

                <div className="flex items-center justify-between pt-2 px-3">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-topbar text-sm font-semibold text-white">
                            AP
                        </div>
                        <div className="flex flex-col min-w-0">
                            <span className="text-sm font-semibold text-ink truncate">Alex Popescu</span>
                            <span className="text-xs text-ink-subdued truncate">alex@example.com</span>
                        </div>
                    </div>
                    <button
                        title="Log out"
                        className="p-2 text-ink-subdued hover:text-critical rounded-lg hover:bg-critical-bg transition-colors focus-visible:outline-2 focus-visible:outline-focus"
                    >
                        <LogOut className="h-5 w-5" />
                    </button>
                </div>
            </div>

        </aside>
    );
}
