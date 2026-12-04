export default function Card({ children, className = "", ...props }) {
    return (
        <section
            className={`border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 ${className}`}
            {...props}
        >
            {children}
        </section>
    );
}
