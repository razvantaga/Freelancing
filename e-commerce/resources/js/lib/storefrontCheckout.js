const CART_STORAGE_KEY = 'storefront:cart';
const DEMO_ORDER_STORAGE_KEY = 'storefront:demo-order';

export function readCartItems(fallback = []) {
    if (typeof window === 'undefined') {
        return fallback;
    }

    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);

    if (storedCart === null) {
        return fallback;
    }

    const cartItems = JSON.parse(storedCart);

    if (!Array.isArray(cartItems)) {
        throw new TypeError('Stored cart data must be an array.');
    }

    return cartItems;
}

export function saveCartItems(cartItems) {
    if (!Array.isArray(cartItems)) {
        throw new TypeError('Cart data must be an array.');
    }

    if (typeof window !== 'undefined') {
        window.localStorage.setItem(
            CART_STORAGE_KEY,
            JSON.stringify(cartItems),
        );
    }
}

export function readDemoOrder() {
    if (typeof window === 'undefined') {
        return null;
    }

    const storedOrder = window.sessionStorage.getItem(DEMO_ORDER_STORAGE_KEY);

    if (storedOrder === null) {
        return null;
    }

    const order = JSON.parse(storedOrder);

    if (!order || typeof order !== 'object' || Array.isArray(order)) {
        throw new TypeError('Stored demo order must be an object.');
    }

    return order;
}

export function saveDemoOrder(order) {
    if (!order || typeof order !== 'object' || Array.isArray(order)) {
        throw new TypeError('Demo order data must be an object.');
    }

    if (typeof window !== 'undefined') {
        window.sessionStorage.setItem(
            DEMO_ORDER_STORAGE_KEY,
            JSON.stringify(order),
        );
    }
}

export function clearDemoOrder() {
    if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem(DEMO_ORDER_STORAGE_KEY);
    }
}
