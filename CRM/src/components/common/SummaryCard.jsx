import Card from "./Card";

export default function SummaryCard({ id, label, title, subtitle, className = "", children }) {
    return (
        <Card className={`p-5 sm:p-6 ${className}`} aria-labelledby={id}>
            <h2 id={id} className="sr-only">
                {label}
            </h2>
            <p className="text-base font-semibold text-zinc-900 dark:text-white">{title}</p>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{subtitle}</p>
            {children}
        </Card>
    );
}
