import { useMemo, useState } from 'react';

import { categoryPageSize, products } from '@/lib/data';
import {
    categoryBySlug,
    categoryTitleBySlug,
    createInitialFilters,
} from './categoryConfig';

export default function useCategoryCatalog({ categorySlug, searchQuery = '' }) {
    const maxAvailablePrice = Math.ceil(
        Math.max(0, ...products.map((product) => Number(product.price) || 0)),
    );

    const [filters, setFilters] = useState(() => {
        const category = categoryBySlug[categorySlug];

        return {
            ...createInitialFilters(maxAvailablePrice),
            categories: category ? [category] : [],
        };
    });
    const [searchText, setSearchText] = useState(searchQuery);
    const [sortBy, setSortBy] = useState('featured');
    const [view, setView] = useState('grid');
    const [currentPage, setCurrentPage] = useState(1);
    const [isFiltersOpen, setIsFiltersOpen] = useState(false);

    const categoryOptions = useMemo(() => {
        const counts = products.reduce((result, product) => {
            if (product.category) {
                result[product.category] = (result[product.category] || 0) + 1;
            }

            return result;
        }, {});

        return Object.entries(counts).map(([name, count]) => ({
            name,
            count,
        }));
    }, []);

    const filteredProducts = useMemo(() => {
        let result = [...products];

        if (searchText.trim()) {
            const query = searchText.trim().toLowerCase();
            result = result.filter((product) =>
                [product.name, product.category, product.description]
                    .filter(Boolean)
                    .some((value) => value.toLowerCase().includes(query)),
            );
        }

        if (filters.categories.length) {
            result = result.filter((product) =>
                filters.categories.includes(product.category),
            );
        }

        if (filters.minPrice !== '') {
            result = result.filter(
                (product) => Number(product.price) >= Number(filters.minPrice),
            );
        }

        if (filters.maxPrice !== '') {
            result = result.filter(
                (product) => Number(product.price) <= Number(filters.maxPrice),
            );
        }

        if (filters.sizes.length) {
            result = result.filter((product) =>
                filters.sizes.some((size) =>
                    (product.sizes || []).includes(size),
                ),
            );
        }

        if (filters.colors.length) {
            result = result.filter((product) =>
                filters.colors.some((color) =>
                    (product.colors || []).includes(color),
                ),
            );
        }

        if (filters.inStock) {
            result = result.filter((product) => product.inStock === true);
        }

        if (filters.onSale) {
            result = result.filter((product) => {
                const oldPrice = product.oldPrice ?? product.compareAtPrice;

                return oldPrice && Number(oldPrice) > Number(product.price);
            });
        }

        switch (sortBy) {
            case 'newest':
                result.sort(
                    (a, b) =>
                        new Date(b.createdAt || b.created_at || 0) -
                        new Date(a.createdAt || a.created_at || 0),
                );
                break;

            case 'price-asc':
                result.sort((a, b) => Number(a.price) - Number(b.price));
                break;

            case 'price-desc':
                result.sort((a, b) => Number(b.price) - Number(a.price));
                break;

            case 'rating':
                result.sort(
                    (a, b) => Number(b.rating || 0) - Number(a.rating || 0),
                );
                break;

            default:
                break;
        }

        return result;
    }, [filters, searchText, sortBy]);

    const categoryTitle = searchText.trim()
        ? 'Search results'
        : categoryTitleBySlug[categorySlug] || 'Shop all';
    const totalPages = Math.ceil(filteredProducts.length / categoryPageSize);

    const paginatedProducts = useMemo(() => {
        const start = (currentPage - 1) * categoryPageSize;

        return filteredProducts.slice(start, start + categoryPageSize);
    }, [filteredProducts, currentPage]);

    const activeFiltersCount =
        filters.categories.length +
        filters.sizes.length +
        filters.colors.length +
        Number(filters.minPrice !== '') +
        Number(
            filters.maxPrice !== '' &&
                filters.maxPrice !== String(maxAvailablePrice),
        ) +
        Number(filters.inStock) +
        Number(filters.onSale);

    const resetFilters = () => {
        setFilters(createInitialFilters(maxAvailablePrice));
        setCurrentPage(1);
    };

    const changePage = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const applyFilters = () => {
        setCurrentPage(1);
        setIsFiltersOpen(false);
    };

    const handleSearchChange = (event) => {
        setSearchText(event.target.value);
    };

    const handleSortChange = (event) => {
        setSortBy(event.target.value);
        setCurrentPage(1);
    };

    const openFilters = () => setIsFiltersOpen(true);
    const closeFilters = () => setIsFiltersOpen(false);

    const startResult =
        filteredProducts.length === 0
            ? 0
            : (currentPage - 1) * categoryPageSize + 1;

    const endResult = Math.min(
        currentPage * categoryPageSize,
        filteredProducts.length,
    );

    return {
        activeFiltersCount,
        applyFilters,
        categoryOptions,
        categoryTitle,
        changePage,
        currentPage,
        endResult,
        filters,
        filteredProducts,
        closeFilters,
        handleSearchChange,
        handleSortChange,
        isFiltersOpen,
        maxAvailablePrice,
        openFilters,
        paginatedProducts,
        resetFilters,
        searchText,
        setFilters,
        setView,
        sortBy,
        startResult,
        totalPages,
        view,
    };
}
