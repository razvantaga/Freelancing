import { useCallback, useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../common/Sidebar";
import Topbar from "../common/Topbar";

export default function MainLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const closeSidebar = useCallback(() => {
        setIsSidebarOpen(false);
    }, []);

    const openSidebar = useCallback(() => {
        setIsSidebarOpen(true);
    }, []);

    return (
        <div className="min-h-screen bg-zinc-100 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={closeSidebar}
            />

            <main className="min-w-0 flex-1 lg:ml-72">
                <Topbar
                    isSidebarOpen={isSidebarOpen}
                    onMenuClick={openSidebar}
                />

                <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}