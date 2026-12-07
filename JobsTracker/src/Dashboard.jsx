import { useState } from "react";
import Asidebar from "./components/Dashboard/Asidebar";
import Header from "./components/Dashboard/Header";
import Main from "./components/Dashboard/Main";
import Analytics from "./components/Dashboard/Analytics";
import Applications from "./components/Dashboard/Applications";
import Activity from "./components/Dashboard/Activity";
import { useApplications } from "./lib/ApplicationsContext";

/**
 * Dashboard Component - Page at "/dashboard"
 *
 * Shows the sidebar, the page header and one of the tabs:
 * "dashboard" (Main), "analytics", "applications" or "activity".
 * Reads the applications from ApplicationsProvider and passes them to the active tab.
 */
export default function Dashboard() {
    const [activeTab, setActiveTab] = useState("dashboard");
    const { jobApplications: jobsApplications } = useApplications();

    return (
        <div className="flex min-h-screen bg-canvas text-ink antialiased">
            <Asidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <main className="min-w-0 flex-1">
                <Header activeTab={activeTab} />

                {activeTab === "dashboard" && <Main jobsApplications={jobsApplications} />}
                {activeTab === "analytics" && <Analytics jobsApplications={jobsApplications} />}
                {activeTab === "applications" && <Applications jobsApplications={jobsApplications} />}
                {activeTab === "activity" && <Activity jobsApplications={jobsApplications} />}
            </main>

        </div>
    );
}