import { FiSearch, FiSliders, FiChevronDown, FiPlus } from "react-icons/fi";

/**
 * Filters Component - Search and filtering toolbar
 * 
 * Provides:
 * - Text search by job title or company name
 * - Priority filter dropdown (all/high/medium/low)
 * - Location filter dropdown (all/remote/hybrid/onsite)
 * - Sort options (newest, oldest, priority, A-Z)
 * - "Add application" button to create new jobs
 * 
 * Props: Various setters for search, filter, and sort state
 * 
 * SUGGESTION: Add a "Clear filters" button or badge to show active filters count
 * SUGGESTION: Implement saved filter presets (e.g., "High priority remote jobs")
 * SUGGESTION: Add advanced search with date range selection
 * SUGGESTION: Include filter history or recently used filter combinations
 */
export default function Filters({ searchInputRef, setFormModal, setJobApplication, setIsEditing, setSearchQuery, setPriorityFilter, setLocationFilter, sortType, setSortType }) {

    const openModalHandle = () => {
        setJobApplication(null);
        setFormModal(true);
        setIsEditing(false);
    }
    return (
        <div className="mb-6 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">

                {/* Search */}
                <div className="relative min-w-0 flex-1">
                    <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />

                    <input ref={searchInputRef} type="text" placeholder="Search by job title or company..." onChange={(e) => setSearchQuery(e.target.value)}
                        className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    />
                </div>

                {/* Filters */}
                <div className="flex items-center gap-2">
                    {/* Priority */}
                    <div className="relative">
                        <select defaultValue="all" onChange={(e) => setPriorityFilter(e.target.value)}
                            className="h-10 appearance-none rounded-xl border border-slate-200 bg-white pl-3 pr-9 text-sm font-medium text-slate-700 shadow-sm outline-none transition hover:border-slate-300 hover:bg-slate-50 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                        >
                            <option value="all">Priority</option>
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>

                        <FiChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>

                    {/* Location */}
                    <div className="relative">
                        <select defaultValue="all" onChange={(e) => setLocationFilter(e.target.value)}
                            className="h-10 appearance-none rounded-xl border border-slate-200 bg-white pl-3 pr-9 text-sm font-medium text-slate-700 shadow-sm outline-none transition hover:border-slate-300 hover:bg-slate-50 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                        >
                            <option value="all">Location</option>
                            <option value="remote">Remote</option>
                            <option value="hybrid">Hybrid</option>
                            <option value="onsite">On-site</option>
                        </select>

                        <FiChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>

                    {/* Sort */}
                    <div className="relative">
                        <select value={sortType} onChange={(e) => setSortType(e.target.value)}
                            className="h-10 appearance-none rounded-xl border border-slate-200 bg-white pl-3 pr-9 text-sm font-medium text-slate-700 shadow-sm outline-none transition hover:border-slate-300 hover:bg-slate-50 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                        >
                            <option value="newest">Newest</option>
                            <option value="oldest">Oldest</option>
                            <option value="priority">Priority</option>
                            <option value="position">A–Z</option>
                            <option value="manual">Manual</option>
                        </select>

                        <FiChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>
                </div>
                <button type="button" onClick={openModalHandle}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                >
                    <FiPlus size={16} />
                    <span>Add application</span>
                </button>

            </div>
        </div>
    );
}