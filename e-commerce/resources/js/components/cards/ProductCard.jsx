import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import { currency } from '@/lib/data';
import { getProductHref } from '@/lib/navigation';
import { Link } from '@inertiajs/react';
import ArrowIcon from '../common/ArrowIcon';

function WishlistProductCard({ product, onRemove, onAddToCart, canAddToCart }) {
    const oldPrice = product.oldPrice ?? product.compareAtPrice;
    const hasDiscount = oldPrice && Number(oldPrice) > Number(product.price);
    const productHref = getProductHref(product);

    return (
        <article className="group min-w-0">
            <div className="relative aspect-[4/5] overflow-hidden bg-brand-light">
                <Link
                    href={productHref}
                    aria-label={`View ${product.name}`}
                    className="block h-full w-full"
                >
                    {product.image ? (
                        <img
                            src={product.image}
                            alt={product.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center">
                            <span className="font-display text-lg text-brand-muted">
                                {product.name}
                            </span>
                        </div>
                    )}
                </Link>

                {product.badge && (
                    <span className="absolute bottom-3 left-3 bg-white px-3 py-1.5 text-[10px] font-medium tracking-wider text-brand uppercase">
                        {product.badge}
                    </span>
                )}

                <Button
                    type="button"
                    onClick={() => onRemove(product)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    title="Remove from wishlist"
                    className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand shadow-sm transition-colors hover:bg-brand hover:text-white"
                >
                    <Icon name="trash" size={17} />
                </Button>
            </div>

            <div className="flex flex-col pt-4">
                <p className="mb-2 text-xs text-brand-muted">
                    {product.category}
                </p>

                <Link
                    href={productHref}
                    className="text-sm leading-6 font-medium text-brand transition-colors hover:text-brand-muted"
                >
                    {product.name}
                </Link>

                {product.rating != null && (
                    <div className="mt-2 flex items-center gap-2 text-xs text-brand-muted">
                        <span className="tracking-wider text-brand">
                            {'★'.repeat(
                                Math.max(
                                    0,
                                    Math.min(
                                        5,
                                        Math.round(Number(product.rating)),
                                    ),
                                ),
                            )}
                        </span>

                        <span>
                            {product.rating}
                            {product.reviews != null && ` (${product.reviews})`}
                        </span>
                    </div>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                    {hasDiscount && (
                        <span className="text-brand-muted line-through">
                            {currency}
                            {Number(oldPrice).toFixed(2)}
                        </span>
                    )}

                    <span className="font-medium text-brand">
                        {currency}
                        {Number(product.price).toFixed(2)}
                    </span>
                </div>

                <Button
                    type="button"
                    disabled={!canAddToCart}
                    onClick={() => onAddToCart(product)}
                    className="mt-5 flex w-full items-center justify-center gap-2 border border-brand/30 px-4 py-3 text-xs font-medium tracking-[0.1em] text-brand uppercase transition-colors hover:border-brand hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <Icon name="bag" size={16} />
                    Add to cart
                </Button>
            </div>
        </article>
    );
}

function QuantitySelector({ quantity, onDecrease, onIncrease }) {
    return (
        <div className="inline-flex h-10 items-center border border-brand/15">
            <Button
                type="button"
                onClick={onDecrease}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="flex h-full w-9 items-center justify-center transition-colors hover:bg-brand/5 disabled:cursor-not-allowed disabled:opacity-30"
            >
                <span aria-hidden="true">−</span>
            </Button>

            <span className="min-w-8 text-center text-sm tabular-nums">
                {quantity}
            </span>

            <Button
                type="button"
                onClick={onIncrease}
                aria-label="Increase quantity"
                className="flex h-full w-9 items-center justify-center transition-colors hover:bg-brand/5"
            >
                <span aria-hidden="true">+</span>
            </Button>
        </div>
    );
}

function CartProductCard({ product, onIncrease, onDecrease, onRemove }) {
    const productHref = getProductHref(product);

    return (
        <article className="grid grid-cols-[104px_1fr] gap-4 border-b border-brand/10 py-6 sm:grid-cols-[120px_1fr_auto] sm:gap-6">
            <Link
                href={productHref}
                className="block overflow-hidden bg-brand-light"
            >
                <img
                    src={product.image}
                    alt={product.name}
                    className="aspect-[4/5] h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
            </Link>

            <div className="flex min-w-0 flex-col">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <p className="mb-1 text-[10px] tracking-[0.16em] text-brand-muted uppercase">
                            {product.category}
                        </p>

                        <Link
                            href={productHref}
                            className="font-display text-lg leading-snug text-brand transition-colors hover:text-brand-muted"
                        >
                            {product.name}
                        </Link>
                    </div>

                    <Button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-brand-muted transition-colors hover:text-red-700 sm:hidden"
                    >
                        <Icon name="trash" size={17} />
                    </Button>
                </div>

                {product.customization && (
                    <div className="mt-3 space-y-1 text-xs text-brand-muted">
                        {product.customization.color && (
                            <p>Color: {product.customization.color}</p>
                        )}
                        {product.customization.size && (
                            <p>Size: {product.customization.size}</p>
                        )}
                        {product.customization.text && (
                            <p>
                                Personalization: "{product.customization.text}"
                            </p>
                        )}
                    </div>
                )}

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5 sm:justify-start sm:gap-6">
                    <QuantitySelector
                        quantity={product.quantity}
                        onDecrease={() => onDecrease(product.id)}
                        onIncrease={() => onIncrease(product.id)}
                    />

                    <Button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        className="hidden items-center gap-1.5 text-xs text-brand-muted transition-colors hover:text-red-700 sm:inline-flex"
                    >
                        <Icon name="trash" size={14} />
                        Remove
                    </Button>
                </div>
            </div>

            <div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:block sm:pt-1 sm:text-right">
                <span className="text-xs text-brand-muted sm:hidden">
                    Subtotal
                </span>

                <div>
                    <p className="text-sm font-medium text-brand tabular-nums">
                        {(product.price * product.quantity).toFixed(2)}{' '}
                        {currency}
                    </p>
                    {product.quantity > 1 && (
                        <p className="mt-1 text-xs text-brand-muted">
                            {product.price.toFixed(2)} {currency} / item
                        </p>
                    )}
                </div>
            </div>
        </article>
    );
}

export default function ProductCard({
    product,
    variant = 'default',
    ...props
}) {
    if (variant === 'wishlist') {
        return <WishlistProductCard product={product} {...props} />;
    }

    if (variant === 'cart') {
        return <CartProductCard product={product} {...props} />;
    }

    return <CatalogProductCard product={product} />;
}

function CatalogProductCard({ product }) {
    const productHref = getProductHref(product);

    return (
        <article className="group">
            <Link href={productHref} className="block">
                <div className="relative aspect-[4/5] overflow-hidden bg-brand-light">
                    <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {product.badge && (
                        <span className="absolute top-3 left-3 bg-white px-3 py-1.5 text-[10px] font-medium tracking-wider text-brand uppercase">
                            {product.badge}
                        </span>
                    )}

                    <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100">
                        <ArrowIcon />
                    </span>
                </div>

                <div className="pt-4">
                    <p className="mb-2 text-xs text-brand-muted">
                        {product.category}
                    </p>

                    <h3 className="text-sm font-medium text-brand transition-colors group-hover:text-brand-muted">
                        {product.name}
                    </h3>

                    <div className="mt-2 flex items-center gap-2 text-sm">
                        <span className="font-medium text-brand">
                            {currency}
                            {product.price.toFixed(2)}
                        </span>

                        {product.compareAtPrice && (
                            <span className="text-brand-muted line-through">
                                {currency}
                                {product.compareAtPrice.toFixed(2)}
                            </span>
                        )}
                    </div>
                </div>
            </Link>
        </article>
    );
}
