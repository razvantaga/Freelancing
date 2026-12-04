const tones = {
    neutral: {
        box: "bg-zinc-50 dark:bg-zinc-800/40 text-zinc-500 dark:text-zinc-400",
        value: "text-zinc-900 dark:text-white",
    },
    rose: {
        box: "bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400",
        value: "text-rose-700 dark:text-rose-300",
    },
    amber: {
        box: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300",
        value: "text-amber-700 dark:text-amber-300",
    },
};

const sizes = {
    sm: { box: "p-3 text-[11px]", value: "text-sm" },
    lg: { box: "p-4 text-xs", value: "text-xl" },
};

export default function MetricTile({ label, value, tone = "neutral", size = "sm" }) {
    return (
        <div className={`${sizes[size].box} ${tones[tone].box}`}>
            {label}
            <b className={`mt-1 block font-semibold tabular-nums ${sizes[size].value} ${tones[tone].value}`}>{value}</b>
        </div>
    );
}
