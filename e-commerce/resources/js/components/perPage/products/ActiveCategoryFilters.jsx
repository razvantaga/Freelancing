import Button from '@/components/UI/Button';

export default function ActiveCategoryFilters({
    activeFiltersCount,
    filters,
    onReset,
}) {
    if (activeFiltersCount === 0) {
        return null;
    }

    return (
        <div className="mb-7 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs text-brand-muted">
                Active filters:
            </span>

            {[...filters.categories, ...filters.sizes, ...filters.colors].map(
                (value) => (
                    <span
                        key={value}
                        className="bg-brand-light px-3 py-1.5 text-xs text-brand"
                    >
                        {value}
                    </span>
                ),
            )}

            <Button
                type="button"
                onClick={onReset}
                className="ml-1 text-xs text-brand-muted underline underline-offset-4 hover:text-brand"
            >
                Clear all
            </Button>
        </div>
    );
}
