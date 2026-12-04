import { LayoutDashboard, BarChart3, Briefcase, Bell, Calendar, Settings, LogOut } from "lucide-react";

// 1. Structură de date pentru link-uri (ușor de întreținut)
const navigation = [
    { name: "Dashboard", page: "dashboard", href: "#", icon: LayoutDashboard, current: true },
    { name: "Analytics", page: "analytics", href: "#", icon: BarChart3, current: false },
    { name: "Applications", page: "applications", href: "#", icon: Briefcase, current: false },
    { name: "Activity", page: "activity", href: "#", icon: Bell, current: false },
];

export default function Asidebar({ activeTab, setActiveTab }) {

    const changeTabHandle = (e, tabName) => {
        e.preventDefault();
        console.log(tabName);
        setActiveTab(tabName);
    }

    return (
        // Folosim <aside> semantic și flexbox pentru a împinge footer-ul în jos
        <aside className="flex flex-col justify-between w-64 min-h-screen bg-white border-r border-slate-200 p-6 text-slate-600">

            {/* Zona de sus: Brand / Logo */}
            <div>
                <div className="flex items-center gap-3 pb-8 pt-2 px-2">
                    <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-sm shadow-indigo-600/20">
                        <Briefcase className="h-6 w-6" />
                    </div>
                    <h1 className="text-lg font-semibold tracking-tight text-slate-900 font-sans">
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
                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 group no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40
                    ${item.page === activeTab
                                            ? "bg-indigo-50 text-indigo-700"
                                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                        }`}
                                >
                                    <item.icon
                                        className={`h-5 w-5 shrink-0 transition-colors
                      ${item.page === activeTab ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"}`}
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
            <div className="border-t border-slate-200 pt-4 space-y-2">
                <a
                    href="#"
                    className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                >
                    <Settings className="h-5 w-5 text-slate-400 group-hover:text-slate-600" />
                    Settings
                </a>

                <div className="flex items-center justify-between pt-2 px-3">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                            AP
                        </div>
                        <div className="flex flex-col min-w-0">
                            <span className="text-sm font-semibold text-slate-900 truncate">Alex Popescu</span>
                            <span className="text-xs text-slate-500 truncate">alex@example.com</span>
                        </div>
                    </div>
                    <button
                        title="Log out"
                        className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                    >
                        <LogOut className="h-5 w-5" />
                    </button>
                </div>
            </div>

        </aside>
    );
}
