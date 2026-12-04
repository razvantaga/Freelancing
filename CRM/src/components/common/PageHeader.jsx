export default function PageHeader({ title, subtitle, children }) {
    return (
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h1 className="text-4xl font-medium text-zinc-900 dark:text-white">{title}</h1>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{subtitle}</p>
            </div>
            {children}
        </div>
    );
}
