import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Pagination({
  currentPage,
  setCurrentPage,
  totalPages,
}) {
  if (!totalPages || totalPages <= 1) return null;

  const pageNeighbors = 1;
  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - pageNeighbors && i <= currentPage + pageNeighbors)
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return (
    <nav className="my-10 flex justify-center">
      <ul className="flex items-center gap-2 rounded-full bg-white px-3 py-2">
        {/* Previous */}
        <li>
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            aria-label="Pagina anterioară"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
              currentPage === 1
                ? "cursor-not-allowed border-transparent text-slate-300"
                : "border-slate-200 text-slate-900 hover:border-slate-900"
            }`}
          >
            <FiChevronLeft size={18} aria-hidden="true" />
          </button>
        </li>

        {/* Pages */}
        {pages.map((page, index) =>
          page === "..." ? (
            <li
              key={`ellipsis-${index}`}
              className="px-2 text-slate-500 select-none"
            >
              ...
            </li>
          ) : (
            <li key={page}>
              <button
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-current={page === currentPage ? "page" : undefined}
                className={`flex h-10 min-w-[40px] items-center justify-center rounded-full border px-3 text-sm font-bold transition ${
                  page === currentPage
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-transparent text-slate-700 hover:border-slate-900"
                }`}
              >
                {page}
              </button>
            </li>
          ),
        )}

        {/* Next */}
        <li>
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            aria-label="Pagina următoare"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
              currentPage === totalPages
                ? "cursor-not-allowed border-transparent text-slate-300"
                : "border-slate-200 text-slate-900 hover:border-slate-900"
            }`}
          >
            <FiChevronRight size={18} aria-hidden="true" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
