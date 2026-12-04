import { FiSearch, FiSliders, FiChevronDown } from "react-icons/fi";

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
export default function Filters({ searchInputRef, setSearchQuery, setPriorityFilter, setLocationFilter, sortType, setSortType }) {

    return (
        <div className="card mb-4 p-2">
            <div className="flex flex-col gap-2 md:flex-row md:items-center">

                {/* Search */}
                <div className="relative min-w-0 flex-1">
                    <FiSearch className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-subdued" size={15} />

                    <input ref={searchInputRef} type="text" placeholder="Search by job title or company..." onChange={(e) => setSearchQuery(e.target.value)}
                        className="input pl-8"
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2">
                    {/* Priority */}
                    <div className="relative">
                        <select defaultValue="all" onChange={(e) => setPriorityFilter(e.target.value)}
                            className="select w-auto"
                        >
                            <option value="all">Priority</option>
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>

                        <FiChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-subdued" />
                    </div>

                    {/* Location */}
                    <div className="relative">
                        <select defaultValue="all" onChange={(e) => setLocationFilter(e.target.value)}
                            className="select w-auto"
                        >
                            <option value="all">Location</option>
                            <option value="remote">Remote</option>
                            <option value="hybrid">Hybrid</option>
                            <option value="onsite">On-site</option>
                        </select>

                        <FiChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-subdued" />
                    </div>

                    {/* Sort */}
                    <div className="relative">
                        <select value={sortType} onChange={(e) => setSortType(e.target.value)}
                            className="select w-auto"
                        >
                            <option value="newest">Newest</option>
                            <option value="oldest">Oldest</option>
                            <option value="priority">Priority</option>
                            <option value="position">A–Z</option>
                            <option value="manual">Manual</option>
                        </select>

                        <FiChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-subdued" />
                    </div>
                </div>

            </div>
        </div>
    );
}