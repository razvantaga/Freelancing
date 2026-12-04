import Search from "../UI/Search";

export default function ListToolbar({
    searchName,
    searchQuery,
    setSearchQuery,
    filtersLabel,
    className = "",
    children,
}) {
    return (
        <div className={`flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 ${className}`}>
            <Search name={searchName} value={searchQuery} setSearchQuery={setSearchQuery} />
            <div
                className="flex max-w-full flex-wrap gap-1 bg-zinc-100 dark:bg-zinc-800 p-1"
                role={filtersLabel ? "tablist" : undefined}
                aria-label={filtersLabel}
            >
                {children}
            </div>
        </div>
    );
}
