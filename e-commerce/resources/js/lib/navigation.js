export function getProductHref(product) {
    const identifier = product.slug ?? product.id;

    if (identifier == null) {
        return '/shop';
    }

    const categorySlug = String(product.category || 'products')
        .toLowerCase()
        .replace(/&/g, 'and')
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    return `/category/${categorySlug}/product/${encodeURIComponent(identifier)}`;
}
