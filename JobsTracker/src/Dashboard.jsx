import { useState } from "react";
import Asidebar from "./components/Dashboard/Asidebar";
import Header from "./components/Dashboard/Header";
import Main from "./components/Dashboard/Main";
import Analytics from "./components/Dashboard/Analytics";
import Applications from "./components/Dashboard/Applications";
import Activity from "./components/Dashboard/Activity";
import JobsApplications from "./lib/applications.json";

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState("dashboard");
    const [jobsApplications, setJobApplications] = useState(JobsApplications);
    console.log(jobsApplications);

    return (
        <div className="flex min-h-screen bg-slate-100 text-slate-900 antialiased">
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