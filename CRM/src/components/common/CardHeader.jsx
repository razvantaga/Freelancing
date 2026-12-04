export default function CardHeader({ id, title, linkLabel, className = "", onLinkClick }) {
    return (
        <div className={`flex items-center justify-between gap-3 ${className}`}>
            <h2 id={id} className="text-lg font-semibold text-zinc-900 dark:text-white">
                {title}
            </h2>
            {linkLabel && (
                <button
                    className="text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-900 underline underline-offset-4 dark:text-zinc-100 hover:text-orange-600 dark:hover:text-orange-300 cursor-pointer"
                    onClick={onLinkClick}
                >
                    {linkLabel}
                </button>
            )}
        </div>
    );
}
