export default function Filter({ name, value = name, onSelect }) {
    return (
        <button
            className="shrink-0 cursor-pointer px-4 py-2 text-xs font-bold text-zinc-600 dark:text-zinc-300 transition hover:bg-white dark:hover:bg-zinc-700 hover:text-zinc-900 dark:hover:text-white"
            type="button"
            onClick={() => onSelect?.(value)}
        >
            {name}
        </button>
    );
}
