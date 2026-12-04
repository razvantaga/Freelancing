import { useState } from "react";
import { limits } from "../utils/sharedConstants";

// Shared search, filter and pagination state for list tabs.
// items: the full list; initialFilters: e.g. { status: "", month: "" }; pageSize: items per page
// matchesItem(item, normalizedQuery, filters) decides whether an item stays visible.
export default function useListFilters(items, { initialFilters, matchesItem, pageSize = limits }) {
    const [searchQuery, setSearchQueryValue] = useState("");
    const [filters, setFilters] = useState(initialFilters);
    const [currentPage, setCurrentPage] = useState(1);

    const setSearchQuery = (query) => {
        setSearchQueryValue(query);
        setCurrentPage(1);
    };

    const setFilter = (name, value) => {
        setFilters((currentFilters) => ({ ...currentFilters, [name]: value }));
        setCurrentPage(1);
    };

    const resetFilters = () => {
        setSearchQueryValue("");
        setFilters(initialFilters);
        setCurrentPage(1);
    };

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredItems = items.filter((item) => matchesItem(item, normalizedQuery, filters));
    const totalPages = Math.ceil(filteredItems.length / pageSize);
    const paginatedItems = filteredItems.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    return {
        searchQuery,
        setSearchQuery,
        filters,
        setFilter,
        resetFilters,
        currentPage,
        setCurrentPage,
        filteredItems,
        paginatedItems,
        totalPages,
        pageSize,
    };
}
