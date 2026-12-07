import { Link } from '@inertiajs/react';

import { currency } from '@/lib/data';
import { getProductHref } from '@/lib/navigation';

export default function CategoryProductCard({ product, view = 'grid' }) {
    const image = product.image || '/images/placeholder.jpg';
    const oldPrice = product.oldPrice ?? product.compareAtPrice;
    const isList = view === 'list';

    return (
        <article
            className={
                isList
                    ? 'group grid grid-cols-[120px_minmax(0,1fr)] gap-5 border-b border-brand/10 pb-6 sm:grid-cols-[180px_minmax(0,1fr)]'
                    : 'group'
            }
        >
            <div
                className={`relative overflow-hidden bg-brand-light ${
                    isList ? 'aspect-square' : 'aspect-[4/5]'
                }`}
            >
                <Link
                    href={getProductHref(product)}
                    className="block h-full w-full"
                >
                    <img
                        src={image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                </Link>

                {product.badge && (
                    <span className="absolute top-3 left-3 bg-white px-3 py-1.5 text-[10px] font-medium tracking-wider text-brand uppercase">
                        {product.badge}
                    </span>
                )}

                {oldPrice && (
                    <span className="absolute bottom-3 left-3 bg-brand px-3 py-1.5 text-[10px] font-medium tracking-wider text-white uppercase">
                        Sale
                    </span>
                )}
            </div>

            <div className={isList ? 'flex flex-col justify-center' : 'pt-4'}>
                <p className="text-xs text-brand-muted">{product.category}</p>

                <Link
                    href={getProductHref(product)}
                    className="mt-1 inline-block font-display text-lg text-brand transition-colors hover:text-brand-muted"
                >
                    {product.name}
                </Link>

                {isList && (
                    <p className="mt-3 max-w-lg text-sm leading-7 text-brand-muted">
                        {product.description ||
                            'A thoughtfully designed piece, made to bring a personal touch to everyday moments.'}
                    </p>
                )}

                <div className="mt-2 flex items-center gap-2 text-sm">
                    <span className="font-medium text-brand">
                        {currency}
                        {Number(product.price).toFixed(2)}
                    </span>

                    {oldPrice && (
                        <span className="text-brand-muted line-through">
                            {currency}
                            {Number(oldPrice).toFixed(2)}
                        </span>
                    )}
                </div>

                {product.rating && (
                    <p className="mt-2 text-xs text-brand-muted">
                        ★ {product.rating}
                        {product.reviews ? ` · ${product.reviews} reviews` : ''}
                    </p>
                )}
            </div>
        </article>
    );
}
