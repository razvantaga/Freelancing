export default function ModalHeading({ id, title, subtitle }) {
    return (
        <div className="sticky top-0 z-10 border-b border-zinc-100 bg-white px-6 py-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 id={id} className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                {title}
            </h2>
            <p className="mt-1 text-sm leading-5 text-zinc-500 dark:text-zinc-400">{subtitle}</p>
        </div>
    );
}
