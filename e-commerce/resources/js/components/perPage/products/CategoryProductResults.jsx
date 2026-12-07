import Button from '@/components/UI/Button';
import Pagination from '@/components/common/Pagination';
import CategoryProductCard from './CategoryProductCard';

export default function CategoryProductResults({
    currentPage,
    onClearFilters,
    onPageChange,
    paginatedProducts,
    totalPages,
    view,
}) {
    return (
        <>
            {paginatedProducts.length > 0 ? (
                <div
                    className={
                        view === 'grid'
                            ? 'grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6'
                            : 'space-y-6'
                    }
                >
                    {paginatedProducts.map((product) => (
                        <CategoryProductCard
                            key={product.id}
                            product={product}
                            view={view}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex min-h-80 flex-col items-center justify-center border border-brand/10 bg-white px-6 text-center">
                    <h2 className="font-display text-2xl text-brand">
                        No products found
                    </h2>

                    <p className="mt-3 max-w-sm text-sm leading-7 text-brand-muted">
                        We couldn't find products matching your filters. Try
                        changing your selection.
                    </p>

                    <Button
                        type="button"
                        onClick={onClearFilters}
                        className="mt-6 bg-brand px-6 py-3 text-sm text-white transition-colors hover:bg-brand/90"
                    >
                        Clear filters
                    </Button>
                </div>
            )}

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={onPageChange}
                ariaLabel="Product pages"
                variant="outlined"
            />
        </>
    );
}
