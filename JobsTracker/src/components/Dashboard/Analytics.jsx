import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, BarChart, Bar } from "recharts";

const months = ["Ian", "Feb", "Mar", "Apr", "Mai", "Iun", "Iul", "Aug", "Sep", "Oct", "Nov", "Dec",];
const COLORS = ["#0ea5e9", "#8b5cf6", "#10b981", "#f43f5e"];

export default function Analytics({ jobsApplications }) {
    const active = jobsApplications.filter(app => app.status !== "applied").length;
    const interviewing = jobsApplications.filter(app => app.status === "interviewing").length;
    const offers = jobsApplications.filter(app => app.status === "offer").length;
    const rejected = jobsApplications.filter(app => app.status === "rejected").length;

    const currentYear = new Date().getFullYear();

    const chartData = months.map((month) => ({
        month,
        jobsApplications: 0,
    }));

    jobsApplications.forEach((application) => {
        if (!application.appliedAt) return;

        const date = new Date(application.appliedAt);
        const year = date.getFullYear();
        const month = date.getMonth();

        if (year === currentYear) {
            chartData[month].jobsApplications++;
        }
    });

    const statusData = Object.values(
        jobsApplications.reduce((acc, application) => {
            const statusKey = application.status || "unknown";
            const statusLabel = application.status || "Necunoscut";

            if (!acc[statusKey]) {
                acc[statusKey] = {
                    name: statusLabel,
                    value: 0,
                };
            }

            acc[statusKey].value++;

            return acc;
        }, {}),
    );

    const total = statusData.reduce((sum, item) => sum + item.value, 0);
    const responded = jobsApplications.filter((application) => application.status !== "applied").length;
    const responseRate = total ? Math.round((responded / total) * 100) : 0;
    const interviewRate = total ? Math.round((interviewing / total) * 100) : 0;
    const offerRate = total ? Math.round((offers / total) * 100) : 0;
    const applicationsWithStageDuration = jobsApplications.filter((application) => typeof application.daysInStage === "number",);
    const averageDaysInStage = applicationsWithStageDuration.length ? Math.round(applicationsWithStageDuration.reduce((sum, application) => sum + application.daysInStage, 0) / applicationsWithStageDuration.length,) : 0;

    return (
        <>
            <section className="mx-auto w-full max-w-9xl px-4 py-5 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md hover:border-slate-300 ">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-500">Total apllications</span>
                        </div>
                        <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900"> {jobsApplications.length}</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md hover:border-slate-300">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-500">Total active</span>
                        </div>
                        <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{active}</p>
                    </div>

                    <div className="rounded-2xl border border-violet-100 bg-violet-50/40 p-5 shadow-sm transition hover:shadow-md hover:border-violet-200">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-violet-700">Total interviewing</span>
                        </div>
                        <p className="mt-2 text-3xl font-semibold tracking-tight text-violet-700">{interviewing}</p>
                    </div>

                    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5 shadow-sm transition hover:shadow-md hover:border-emerald-200">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-emerald-700">Total offer</span>
                        </div>
                        <p className="mt-2 text-3xl font-semibold tracking-tight text-emerald-700">{offers}</p>
                    </div>

                    <div className="rounded-2xl border border-rose-100 bg-rose-50/40 p-5 shadow-sm transition hover:shadow-md hover:border-rose-200">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-rose-700">Total rejected</span>
                            </div>
                        </div>
                        <p className="mt-2 text-3xl font-semibold tracking-tight text-rose-700">{rejected}</p>
                    </div>
                </div>
            </section>

            <div className="mx-auto flex w-full max-w-9xl gap-6 py-5 px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-4xl rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                    <div className="mb-6">
                        <h2 className="text-base font-semibold text-slate-900">Applications Growth</h2>
                        <p className="mt-1 text-sm text-slate-500">Number of job applications each month ({currentYear})</p>
                    </div>

                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="contractGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>

                                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" />

                                <XAxis dataKey="month" axisLine={false} tickLine={false}
                                    tick={{
                                        fill: "#94a3b8",
                                        fontSize: 13,
                                    }}
                                />

                                <YAxis allowDecimals={false} axisLine={false} tickLine={false}
                                    tick={{
                                        fill: "#94a3b8",
                                        fontSize: 13,
                                    }}
                                />

                                <Tooltip />

                                <Area type="monotone" dataKey="jobsApplications" stroke="#6366f1" strokeWidth={3} fill="url(#contractGradient)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="w-full rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-start justify-between gap-4">
                        <div>
                            <h2 className="text-base font-semibold text-slate-900">Applications by status</h2>
                            <p className="mt-1 text-sm text-slate-500">A snapshot of your current pipeline.</p>
                        </div>
                        <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200"> {total} total</span>
                    </div>

                    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative h-[220px] w-[220px] shrink-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={statusData} dataKey="value" innerRadius={68} outerRadius={96} paddingAngle={3} stroke="none" >
                                        {statusData.map((entry, index) => (
                                            <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>

                                    <Tooltip formatter={(value, name) => [`${value} applications`, name]}
                                        contentStyle={{
                                            borderRadius: "10px",
                                            border: "1px solid #e2e8f0",
                                            boxShadow: "0 8px 24px rgba(15, 23, 42, 0.12)",
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>

                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-3xl font-semibold tracking-tight text-slate-900">{total}</span>
                                <span className="text-xs font-medium text-slate-500">applications</span>
                            </div>
                        </div>

                        <div className="w-full flex-1 space-y-3 sm:min-w-[150px]">
                            {statusData.map((item, index) => {
                                const percent = total ? ((item.value / total) * 100).toFixed(0) : 0;

                                return (
                                    <div key={item.name} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 ring-1 ring-inset ring-slate-100">
                                        <div className="flex items-center gap-3">
                                            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length], }} />
                                            <span className="text-sm font-medium capitalize text-slate-700">{item.name}</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-sm text-slate-500">{item.value}</span>
                                            <span className="font-semibold text-slate-900">{percent}%</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto grid w-full max-w-9xl grid-cols-1 gap-6 py-5 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-2">
                    <div className="mb-6">
                        <h2 className="text-base font-semibold text-slate-900">Pipeline by status</h2>
                        <p className="mt-1 text-sm text-slate-500">Compare the number of applications in each stage.</p>
                    </div>

                    <div className="h-[320px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={statusData} barCategoryGap="28%">
                                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />
                                <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 13 }} axisLine={false} tickLine={false} />
                                <YAxis allowDecimals={false} tick={{ fill: "#94a3b8", fontSize: 13 }} axisLine={false} tickLine={false} />
                                <Tooltip formatter={(value) => [`${value} applications`, "Count"]} cursor={{ fill: "#f8fafc" }}
                                    contentStyle={{
                                        borderRadius: "10px",
                                        border: "1px solid #e2e8f0",
                                        boxShadow: "0 8px 24px rgba(15, 23, 42, 0.12)",
                                    }}
                                />
                                <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                    <div className="mb-6">
                        <h2 className="text-base font-semibold text-slate-900">Application insights</h2>
                        <p className="mt-1 text-sm text-slate-500">Understand how your pipeline is progressing.</p>
                    </div>

                    <div className="space-y-5">
                        {[
                            { label: "Response rate", value: responseRate, color: "bg-sky-500" },
                            { label: "Interview rate", value: interviewRate, color: "bg-violet-500" },
                            { label: "Offer rate", value: offerRate, color: "bg-emerald-500" },
                        ].map((metric) => (
                            <div key={metric.label}>
                                <div className="mb-2 flex items-center justify-between text-sm">
                                    <span className="font-medium text-slate-700">{metric.label}</span>
                                    <span className="font-semibold text-slate-900">{metric.value}%</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                    <div className={`h-full rounded-full ${metric.color}`} style={{ width: `${metric.value}%` }} />
                                </div>
                            </div>
                        ))}

                        <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3.5 ring-1 ring-inset ring-slate-100">
                            <span className="text-sm font-medium text-slate-600">Average time in stage</span>
                            <span className="text-lg font-semibold text-slate-900">{averageDaysInStage} days</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}