import { FiSearch } from "react-icons/fi";

export default function Search({ handleSearch }) {
  return (
    <>
      <form className="flex flex-1 max-w-md items-center">
        <div className="relative w-full">
          <FiSearch
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            type="search"
            id="searchMessage"
            name="searchMessage"
            title="Caută"
            placeholder="Caută"
            className="w-full rounded-full border border-transparent bg-slate-100 py-3 pl-11 pr-4 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-slate-900 focus:bg-white"
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>
      </form>
    </>
  );
}
