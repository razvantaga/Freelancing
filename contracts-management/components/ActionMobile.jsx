import { FiSearch } from "react-icons/fi";

export default function ActionMobile() {
  return (
    <>
      <div className="rounded-2xl bg-white p-4 lg:hidden">
        <div className="flex flex-wrap items-center gap-3">
          {/* Filters */}
          <button
            id="openFilters"
            type="button"
            className="flex-1 rounded-2xl bg-slate-100 px-4 py-3 text-left text-sm font-bold text-slate-900 transition hover:bg-slate-200"
          >
            <span>Filtrează</span>
            <span className="mt-1 block text-xs text-slate-500">
              <span id="activeFilters">0</span> filtre active
            </span>
          </button>

          {/* Sort */}
          <div className="min-w-[180px]">
            <label
              htmlFor="sortByMobile"
              className="mb-1 block text-xs font-medium text-slate-500"
            >
              Sortează
            </label>

            <select
              id="sortByMobile"
              name="sortBy"
              className="w-full cursor-pointer rounded-full border border-transparent bg-slate-100 px-4 py-3 text-sm font-bold text-slate-900 outline-none transition focus:border-slate-900"
            >
              <option value="contractSeries">Serie contract</option>
              <option value="companyCUI">CUI</option>
              <option value="companyName">Nume companie</option>
            </select>
          </div>

          {/* Search button */}
          <button
            id="openSearch"
            type="button"
            aria-label="Caută"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-slate-900 transition hover:border-slate-900"
          >
            <FiSearch size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Search form */}
        <form className="mt-4 flex gap-3">
          <input
            type="search"
            id="searchMessageMobile"
            name="searchMessageMobile"
            placeholder="Caută"
            className="flex-1 rounded-full border border-transparent bg-slate-100 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-slate-900 focus:bg-white"
          />

          <button
            type="submit"
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-700"
          >
            Caută
          </button>
        </form>
      </div>
    </>
  );
}
