import Icon from '@/components/UI/Icon';
import { Fragment } from 'react';

export default function TableToolbar({
    id,
    placeholder = 'Search',
    filters = [],
    searchQuery = '',
    onSearchChange,
    filterValues = {},
    onFilterChange,
    onReset,
    selected = 0,
}) {
    // The reset button is optional and shown only while something is filtered.
    const hasActiveFilters =
        searchQuery !== '' || Object.values(filterValues).some(Boolean);

    return (
        <div className="flex flex-wrap items-center gap-2 border-b border-brand/10 p-4">
            <form
                className="w-full min-[768px]:w-auto min-[768px]:grow"
                role="search"
                action="#"
                onSubmit={(event) => event.preventDefault()}
            >
                <label htmlFor={id + 'Search'} className="sr-only">
                    {placeholder}
                </label>
                <div className="flex text-sm">
                    <span className="inline-flex items-center border border-brand/15 bg-brand-light/30 bg-white px-3 py-2 text-sm text-brand-muted">
                        <Icon name="search" size={16} />
                    </span>
                    <input
                        type="search"
                        className="w-full border border-s-0 border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id={id + 'Search'}
                        name="q"
                        placeholder={placeholder}
                        value={searchQuery}
                        onChange={(event) => onSearchChange(event.target.value)}
                    />
                </div>
            </form>
            {filters.map((filter, index) => (
                <Fragment key={filter.name}>
                    <label
                        htmlFor={id + 'Filter' + (index + 1)}
                        className="sr-only"
                    >
                        {filter.label}
                    </label>
                    <div className="relative w-full min-[768px]:w-auto">
                        <select
                            className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-4 text-sm text-brand transition-colors outline-none focus:border-brand"
                            id={id + 'Filter' + (index + 1)}
                            name={filter.name}
                            value={filterValues[filter.name] || ''}
                            onChange={(event) =>
                                onFilterChange(filter.name, event.target.value)
                            }
                        >
                            <option value="">{filter.label}: All</option>
                            {(filter.options || []).map((option) => (
                                <option
                                    value={option.toLowerCase()}
                                    key={option}
                                >
                                    {option}
                                </option>
                            ))}
                        </select>
                        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                            <Icon name="chevron-down" size={16} />
                        </span>
                    </div>
                </Fragment>
            ))}
            {onReset && hasActiveFilters && (
                <button
                    type="button"
                    className="inline-flex items-center gap-2 border border-brand/15 bg-white px-3 py-2 text-sm text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2"
                    onClick={onReset}
                >
                    <Icon name="close" size={14} /> Reset filters
                </button>
            )}
            <p
                className="mb-0 text-sm text-brand-muted min-[992px]:ms-auto"
                hidden={selected === 0}
            >
                <span>{selected}</span> selected
            </p>
        </div>
    );
}
