export default function InvoiceCard({ label, value, icon, color, change, note }) {
    return (
        <article className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5" key={label}>
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{label}</p>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">{value}</p>
                </div>
                <span className={`flex h-10 w-10 items-center justify-center rounded-full ${color}`}>
                    <svg
                        aria-hidden="true"
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        {icon}
                    </svg>
                </span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs">
                <span
                    className={`font-semibold ${change.startsWith("+") ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-700 dark:text-zinc-200"}`}
                >
                    {change}
                </span>
                <span className="text-zinc-500 dark:text-zinc-400">{note}</span>
            </div>
        </article>
    );
}
