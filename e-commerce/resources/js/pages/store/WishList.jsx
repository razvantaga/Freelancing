import { useState } from 'react';

import ProductCard from '@/components/cards/ProductCard';
import Breadcrumb from '@/components/common/Breadcrumb';
import EmptyCart from '@/components/common/EmptyCart';
import PageHeader from '@/components/common/PageHeader';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import StoreLayout from '@/layouts/StoreLayout';
import { initialWishlistProducts } from '@/lib/data';

export default function Wishlist({ onAddToCart }) {
    const [wishlistItems, setWishlistItems] = useState(initialWishlistProducts);

    const canAddToCart = typeof onAddToCart === 'function';

    function handleRemove(productToRemove) {
        setWishlistItems((currentItems) =>
            currentItems.filter((product) => product !== productToRemove),
        );
    }

    function handleAddAllToCart() {
        if (!canAddToCart) return;

        wishlistItems.forEach((product) => {
            onAddToCart(product);
        });
    }

    return (
        <StoreLayout
            activePage="wishlist"
            wishlistCount={wishlistItems.length}
            className="min-h-screen bg-brand-background"
        >
            <main className="px-5 pt-8 pb-20 md:px-8 md:pt-12 md:pb-28 lg:px-12">
                <div className="mx-auto max-w-[1440px]">
                    <Breadcrumb page="Wishlist" />

                    <PageHeader
                        eyebrow="Your personal collection"
                        title="Your wishlist."
                        description="Keep the things you love in one place."
                        aside={
                            <>
                                <Icon name="heart" size={17} />
                                <span>Saved for later</span>
                            </>
                        }
                    />

                    {wishlistItems.length > 0 ? (
                        <>
                            {/* Wishlist toolbar */}
                            <div className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
                                <p
                                    className="text-sm text-brand-muted"
                                    role="status"
                                    aria-live="polite"
                                >
                                    <span className="font-medium text-brand">
                                        {wishlistItems.length}
                                    </span>{' '}
                                    {wishlistItems.length === 1
                                        ? 'product saved'
                                        : 'products saved'}
                                </p>

                                <Button
                                    type="button"
                                    onClick={handleAddAllToCart}
                                    disabled={!canAddToCart}
                                    className="inline-flex items-center justify-center gap-3 border border-brand/30 px-5 py-3 text-xs font-medium tracking-[0.1em] text-brand uppercase transition-colors hover:border-brand hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <Icon name="bag" size={16} />
                                    Add all to cart
                                </Button>
                            </div>

                            {/* Products grid */}
                            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4">
                                {wishlistItems.map((product) => (
                                    <ProductCard
                                        key={
                                            product.id ??
                                            product.slug ??
                                            product.name
                                        }
                                        variant="wishlist"
                                        product={product}
                                        onRemove={handleRemove}
                                        onAddToCart={onAddToCart}
                                        canAddToCart={canAddToCart}
                                    />
                                ))}
                            </div>
                        </>
                    ) : (
                        <EmptyCart />
                    )}
                </div>
            </main>
        </StoreLayout>
    );
}
