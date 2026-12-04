export default function StackedBar({ label, segments }) {
    return (
        <div
            className="mt-5 flex h-2 overflow-hidden bg-zinc-100 dark:bg-zinc-800"
            role="img"
            aria-label={label}
        >
            {segments.map((segment) => (
                <i key={segment.label} style={{ width: `${segment.width}%` }} className={`h-full ${segment.color}`} />
            ))}
        </div>
    );
}
