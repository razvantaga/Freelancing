const statusColors = {
    paid: "bg-emerald-500",
    late: "bg-amber-400",
    overdue: "bg-rose-500",
    sent: "bg-blue-400",
    empty: "bg-zinc-200 dark:bg-zinc-700",
};

export default function Dots({ history, label }) {
    return (
        <span className="inline-flex items-center gap-1.5" role="img" aria-label={label}>
            {history.map((status, index) => (
                <i key={index} className={`h-1.5 w-1.5 rounded-full ${statusColors[status]}`} />
            ))}
        </span>
    );
}
