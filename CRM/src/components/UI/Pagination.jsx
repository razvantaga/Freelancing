export default function Pagination({ currentPage, setCurrentPage, totalPages, totalItems, pageSize }) {
    if (!totalPages || totalPages <= 1) return null;

    const pageNeighbors = 1;
    const pages = [];

    for (let page = 1; page <= totalPages; page++) {
        if (
            page === 1 ||
            page === totalPages ||
            (page >= currentPage - pageNeighbors && page <= currentPage + pageNeighbors)
        ) {
            pages.push(page);
        } else if (pages[pages.length - 1] !== "...") {
            pages.push("...");
        }
    }

    const firstItem = (currentPage - 1) * pageSize + 1;
    const lastItem = Math.min(currentPage * pageSize, totalItems);

    return (
        <div className="flex flex-col gap-3 border-t border-zinc-200 dark:border-zinc-800 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            {totalItems != null && pageSize != null && (
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                    Showing {firstItem}–{lastItem} of {totalItems}
                </span>
            )}
            <nav className="flex items-center gap-1" aria-label="Pagination">
                <button
                    disabled={currentPage === 1}
                    className="flex h-8 w-8 items-center justify-center text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
                    type="button"
                    aria-label="Previous page"
                >
                    ←
                </button>
                {pages.map((page, index) =>
                    page === "..." ? (
                        <span
                            key={`ellipsis-${index}`}
                            className="inline-flex h-9 w-9 items-center justify-center text-sm font-medium tracking-widest text-zinc-400"
                            aria-hidden="true"
                        >
                            ···
                        </span>
                    ) : (
                        <button
                            key={page}
                            type="button"
                            onClick={() => setCurrentPage(page)}
                            aria-label={`Go to page ${page}`}
                            aria-current={page === currentPage ? "page" : undefined}
                            className={`flex h-8 w-8 items-center justify-center text-sm font-medium ${
                                page === currentPage
                                    ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                                    : "text-zinc-600 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                            }`}
                        >
                            {page}
                        </button>
                    ),
                )}
                <button
                    disabled={currentPage === totalPages}
                    className="flex h-8 w-8 items-center justify-center text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
                    type="button"
                    aria-label="Next page"
                >
                    →
                </button>
            </nav>
        </div>
    );
}
