const icons = {
    plus: <path d="M12 5v14M5 12h14" />,
    download: (
        <>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <path d="M7 10l5 5 5-5M12 15V3" />
        </>
    ),
};

const variants = {
    primary:
        "border-zinc-900 bg-zinc-900 dark:border-zinc-50 dark:bg-zinc-50 text-white dark:text-zinc-900 hover:border-zinc-700 hover:bg-zinc-700 dark:hover:border-zinc-200 dark:hover:bg-zinc-200",
    secondary:
        "border-zinc-900 dark:border-zinc-300 bg-transparent text-zinc-900 dark:text-zinc-100 hover:bg-zinc-900 hover:text-white dark:hover:bg-zinc-50 dark:hover:text-zinc-900",
    danger: "border-rose-600 bg-rose-600 text-white hover:border-rose-500 hover:bg-rose-500",
};

// Square button used across the app; any other prop (onClick, type, disabled, autoFocus) goes straight to <button>
export default function Button({
    name,
    variant = "primary",
    icon = "plus",
    className = "h-11 px-6 text-xs font-bold uppercase tracking-[0.15em]",
    ...props
}) {
    return (
        <button
            className={`inline-flex items-center justify-center gap-2 border transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
            {...props}
        >
            {icon && (
                <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    {icons[icon]}
                </svg>
            )}
            {name}
        </button>
    );
}
