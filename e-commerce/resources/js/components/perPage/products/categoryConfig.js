export const categoryBySlug = {
    clothing: 'Clothing',
    accessories: 'Accessories',
    mugs: 'Drinkware',
    drinkware: 'Drinkware',
    gifts: 'Gifts',
    'personalized-gifts': 'Gifts',
};

export const categoryTitleBySlug = {
    clothing: 'Clothing',
    accessories: 'Accessories',
    mugs: 'Mugs & Drinkware',
    drinkware: 'Mugs & Drinkware',
    gifts: 'Personalized Gifts',
    'personalized-gifts': 'Personalized Gifts',
};

export function createInitialFilters(maxPrice) {
    return {
        categories: [],
        minPrice: '',
        maxPrice: String(maxPrice),
        sizes: [],
        colors: [],
        inStock: false,
        onSale: false,
    };
}
