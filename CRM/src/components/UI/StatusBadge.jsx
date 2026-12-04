export default function StatusBadge({ label, className = "" }) {
    return (
        <span
            className={`inline-flex items-center px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ring-1 ring-inset ${className}`}
        >
            <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
            {label}
        </span>
    );
}
