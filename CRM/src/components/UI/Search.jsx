export default function Search({ name, setSearchQuery, value }) {
    return (
        <label className="relative block sm:w-80">
            <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
            >
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
            </svg>
            <input
                className="h-11 w-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/40 pl-10 pr-4 text-sm text-zinc-700 dark:text-zinc-200 outline-none transition placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-orange-600 dark:focus:bg-zinc-900 focus:ring-4 focus:ring-orange-500/15"
                type="search"
                placeholder={`Search ${name}`}
                aria-label={`Search ${name}`}
                value={value}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </label>
    );
}
