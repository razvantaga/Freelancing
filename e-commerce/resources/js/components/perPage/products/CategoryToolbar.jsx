import FormField from '@/components/common/FormField';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import Input from '@/components/UI/Input';
import { categorySortOptions } from '@/lib/data';

export default function CategoryToolbar({
    activeFiltersCount,
    endResult,
    onOpenFilters,
    onSearchChange,
    onSortChange,
    onViewChange,
    productCount,
    searchText,
    sortBy,
    startResult,
    view,
}) {
    return (
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-brand/10 pb-5">
            <FormField
                id="shopSearch"
                label="Search products"
                labelClassName="sr-only"
                className="w-full sm:max-w-xs"
            >
                <Input
                    id="shopSearch"
                    type="search"
                    value={searchText}
                    onChange={onSearchChange}
                    placeholder="Search products..."
                    className="w-full border border-brand/15 bg-white px-3 py-2.5 text-sm text-brand outline-none focus:border-brand"
                />
            </FormField>

            <div className="flex items-center gap-4">
                <Button
                    type="button"
                    onClick={onOpenFilters}
                    className="inline-flex items-center gap-2 border border-brand/20 px-4 py-2.5 text-sm text-brand lg:hidden"
                >
                    <Icon name="filter" size={16} />
                    Filters
                    {activeFiltersCount > 0 && (
                        <span className="flex size-5 items-center justify-center rounded-full bg-brand text-[10px] text-white">
                            {activeFiltersCount}
                        </span>
                    )}
                </Button>

                <p
                    role="status"
                    aria-live="polite"
                    className="text-xs text-brand-muted sm:text-sm"
                >
                    Showing{' '}
                    <strong className="font-medium text-brand">
                        {startResult}–{endResult}
                    </strong>{' '}
                    of{' '}
                    <strong className="font-medium text-brand">
                        {productCount}
                    </strong>{' '}
                    products
                </p>
            </div>

            <div className="flex items-center gap-3">
                <FormField
                    id="shopSort"
                    label="Sort by"
                    className="flex items-center gap-3"
                    labelClassName="hidden text-xs text-brand-muted sm:block"
                >
                    <select
                        id="shopSort"
                        value={sortBy}
                        onChange={onSortChange}
                        className="max-w-40 border border-brand/15 bg-transparent px-3 py-2.5 text-xs text-brand outline-none focus:border-brand sm:max-w-none sm:text-sm"
                    >
                        {categorySortOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </FormField>

                <div className="hidden items-center border border-brand/15 sm:flex">
                    <Button
                        type="button"
                        onClick={() => onViewChange('grid')}
                        aria-label="Grid view"
                        aria-pressed={view === 'grid'}
                        className={`p-2.5 ${
                            view === 'grid'
                                ? 'bg-brand text-white'
                                : 'text-brand-muted hover:text-brand'
                        }`}
                    >
                        <Icon name="grid" size={16} />
                    </Button>

                    <Button
                        type="button"
                        onClick={() => onViewChange('list')}
                        aria-label="List view"
                        aria-pressed={view === 'list'}
                        className={`p-2.5 ${
                            view === 'list'
                                ? 'bg-brand text-white'
                                : 'text-brand-muted hover:text-brand'
                        }`}
                    >
                        <Icon name="list" size={16} />
                    </Button>
                </div>
            </div>
        </div>
    );
}
