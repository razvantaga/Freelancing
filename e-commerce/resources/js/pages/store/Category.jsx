import ActiveCategoryFilters from '@/components/perPage/products/ActiveCategoryFilters';
import CategoryProductResults from '@/components/perPage/products/CategoryProductResults';
import CategoryToolbar from '@/components/perPage/products/CategoryToolbar';
import MobileFiltersDrawer from '@/components/perPage/products/MobileFiltersDrawer';
import ShopFilters from '@/components/perPage/products/ShopFilters';
import ShopHeader from '@/components/perPage/products/ShopHeader';
import useCategoryCatalog from '@/components/perPage/products/useCategoryCatalog';
import StoreLayout from '@/layouts/StoreLayout';

export default function Category({ categorySlug, searchQuery = '' }) {
    const catalog = useCategoryCatalog({ categorySlug, searchQuery });

    const filterProps = {
        filters: catalog.filters,
        setFilters: catalog.setFilters,
        categoryOptions: catalog.categoryOptions,
        maxAvailablePrice: catalog.maxAvailablePrice,
        onReset: catalog.resetFilters,
        onApply: catalog.applyFilters,
    };

    return (
        <StoreLayout activePage="shop">
            <main className="bg-brand-background">
                <ShopHeader
                    productCount={catalog.filteredProducts.length}
                    title={catalog.categoryTitle}
                />

                <div className="mx-auto max-w-7xl px-5 pt-10 pb-20 sm:px-8 lg:pt-14 lg:pb-28">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-14">
                        <aside className="hidden lg:block">
                            <ShopFilters {...filterProps} />
                        </aside>

                        <div className="min-w-0">
                            <CategoryToolbar
                                activeFiltersCount={catalog.activeFiltersCount}
                                endResult={catalog.endResult}
                                onOpenFilters={catalog.openFilters}
                                onSearchChange={catalog.handleSearchChange}
                                onSortChange={catalog.handleSortChange}
                                onViewChange={catalog.setView}
                                productCount={catalog.filteredProducts.length}
                                searchText={catalog.searchText}
                                sortBy={catalog.sortBy}
                                startResult={catalog.startResult}
                                view={catalog.view}
                            />

                            <ActiveCategoryFilters
                                activeFiltersCount={catalog.activeFiltersCount}
                                filters={catalog.filters}
                                onReset={catalog.resetFilters}
                            />

                            <CategoryProductResults
                                currentPage={catalog.currentPage}
                                onClearFilters={catalog.resetFilters}
                                onPageChange={catalog.changePage}
                                paginatedProducts={catalog.paginatedProducts}
                                totalPages={catalog.totalPages}
                                view={catalog.view}
                            />
                        </div>
                    </div>
                </div>
            </main>

            <MobileFiltersDrawer
                isOpen={catalog.isFiltersOpen}
                onClose={catalog.closeFilters}
                filtersProps={filterProps}
            />
        </StoreLayout>
    );
}
