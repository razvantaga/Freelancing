// devide into components: CartSummary, ProductCard, EmptyCart, PageHeader, Breadcrumb

import { Link } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';

import ProductCard from '@/components/cards/ProductCard';
import Breadcrumb from '@/components/common/Breadcrumb';
import EmptyCart from '@/components/common/EmptyCart';
import FormField from '@/components/common/FormField';
import PageHeader from '@/components/common/PageHeader';
import CartSummary from '@/components/perPage/orders/CartSummary';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import Input from '@/components/UI/Input';
import StoreLayout from '@/layouts/StoreLayout';
import { initialCartItems } from '@/lib/data';
import { readCartItems, saveCartItems } from '@/lib/storefrontCheckout';

export default function ShoppingCart() {
    const [cartItems, setCartItems] = useState(initialCartItems);
    const [cartLoaded, setCartLoaded] = useState(false);
    const [couponCode, setCouponCode] = useState('');
    const [couponMessage, setCouponMessage] = useState('');

    useEffect(() => {
        setCartItems(readCartItems(initialCartItems));
        setCartLoaded(true);
    }, []);

    useEffect(() => {
        if (cartLoaded) {
            saveCartItems(cartItems);
        }
    }, [cartItems, cartLoaded]);

    const subtotal = useMemo(
        () =>
            cartItems.reduce(
                (total, item) => total + item.price * item.quantity,
                0,
            ),
        [cartItems],
    );

    const increaseQuantity = (id) => {
        setCartItems((currentItems) =>
            currentItems.map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item,
            ),
        );
    };

    const decreaseQuantity = (id) => {
        setCartItems((currentItems) =>
            currentItems.map((item) =>
                item.id === id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item,
            ),
        );
    };

    const removeItem = (id) => {
        setCartItems((currentItems) =>
            currentItems.filter((item) => item.id !== id),
        );
    };

    const applyCoupon = (event) => {
        event.preventDefault();

        if (!couponCode.trim()) {
            setCouponMessage('Please enter a coupon code.');
            return;
        }

        setCouponMessage('This coupon code is not valid.');
    };

    const shipping = 0;
    const discount = 0;
    const itemCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0,
    );

    return (
        <StoreLayout
            activePage="cart"
            cartCount={itemCount}
            className="min-h-screen bg-brand-background text-brand"
        >
            <main className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
                <Breadcrumb page="Shopping Cart" />

                <PageHeader
                    id="cart-header"
                    className="mb-10"
                    eyebrow="Your selection"
                    title="Shopping Cart"
                    description={`${itemCount} ${itemCount === 1 ? 'item' : 'items'} in your cart`}
                    eyebrowClassName="mb-3 text-[10px] tracking-[0.2em] text-brand-muted uppercase"
                    titleClassName="font-display text-4xl text-brand sm:text-5xl"
                    descriptionClassName="mt-3 text-sm text-brand-muted"
                />

                {cartItems.length === 0 ? (
                    <EmptyCart />
                ) : (
                    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
                        <section>
                            <div className="hidden grid-cols-[120px_1fr_auto] gap-6 border-b border-brand/10 pb-4 text-[10px] tracking-[0.16em] text-brand-muted uppercase sm:grid">
                                <span>Product</span>
                                <span>Details</span>
                                <span className="text-right">Subtotal</span>
                            </div>

                            {cartItems.map((item) => (
                                <ProductCard
                                    key={item.id}
                                    variant="cart"
                                    product={item}
                                    onIncrease={increaseQuantity}
                                    onDecrease={decreaseQuantity}
                                    onRemove={removeItem}
                                />
                            ))}

                            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                                <Link
                                    href="/shop"
                                    className="inline-flex items-center gap-2 text-xs tracking-[0.12em] text-brand-muted uppercase transition-colors hover:text-brand"
                                >
                                    <Icon name="arrowLeft" size={15} />
                                    Continue shopping
                                </Link>

                                <Button
                                    type="button"
                                    onClick={() => setCartItems([])}
                                    className="text-xs text-brand-muted underline underline-offset-4 transition-colors hover:text-red-700"
                                >
                                    Clear cart
                                </Button>
                            </div>

                            <div className="mt-10 border-t border-brand/10 pt-8">
                                <form
                                    onSubmit={applyCoupon}
                                    className="max-w-md"
                                >
                                    <FormField
                                        id="coupon"
                                        label="Have a discount code?"
                                        labelClassName="mb-3 block text-sm font-medium text-brand"
                                    >
                                        <div className="flex">
                                            <div className="flex flex-1 items-center gap-2 border border-brand/15 bg-white px-3">
                                                <Icon
                                                    name="tag"
                                                    size={17}
                                                    className="text-brand-muted"
                                                />
                                                <Input
                                                    id="coupon"
                                                    type="text"
                                                    value={couponCode}
                                                    onChange={(event) => {
                                                        setCouponCode(
                                                            event.target.value,
                                                        );
                                                        setCouponMessage('');
                                                    }}
                                                    placeholder="Enter coupon code"
                                                    className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-brand-muted/60"
                                                />
                                            </div>

                                            <Button
                                                type="submit"
                                                className="bg-brand px-5 text-xs tracking-wider text-white uppercase transition-colors hover:bg-brand/85"
                                            >
                                                Apply
                                            </Button>
                                        </div>

                                        {couponMessage && (
                                            <p className="mt-2 text-xs text-red-700">
                                                {couponMessage}
                                            </p>
                                        )}
                                    </FormField>
                                </form>
                            </div>
                        </section>

                        <div className="lg:sticky lg:top-8">
                            <CartSummary
                                subtotal={subtotal}
                                shipping={shipping}
                                discount={discount}
                            />

                            <div className="mt-5 flex items-start gap-3 px-2 text-xs leading-5 text-brand-muted">
                                <Icon name="truck" size={17} />
                                <p>
                                    Shipping costs and delivery estimates will
                                    be calculated during checkout.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </StoreLayout>
    );
}
