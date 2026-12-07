import { Link } from '@inertiajs/react';
import { useMemo } from 'react';

import Icon from '@/components/UI/Icon';
import { currency, products } from '@/lib/data';
import { getProductHref } from '@/lib/navigation';

export default function RelatedProducts({ currentProduct }) {
    const relatedProducts = useMemo(
        () =>
            products
                .filter(
                    (product) =>
                        product.id !== currentProduct.id &&
                        product.category === currentProduct.category,
                )
                .slice(0, 4),
        [currentProduct],
    );

    if (!relatedProducts.length) {
        return null;
    }

    return (
        <section className="mt-20 border-t border-brand/10 pt-12">
            <div className="mb-7 flex items-end justify-between gap-4">
                <div>
                    <span className="text-xs tracking-[0.18em] text-brand-muted uppercase">
                        Complete the collection
                    </span>
                    <h2 className="mt-2 font-display text-3xl text-brand">
                        You may also like
                    </h2>
                </div>

                <Link
                    href="/shop"
                    className="hidden items-center gap-2 text-sm text-brand underline underline-offset-4 sm:inline-flex"
                >
                    Shop all
                    <Icon name="bag" size={15} />
                </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
                {relatedProducts.map((product) => (
                    <article key={product.id} className="group">
                        <Link
                            href={getProductHref(product)}
                            className="block aspect-[4/5] overflow-hidden bg-brand-light"
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </Link>

                        <p className="mt-3 text-xs text-brand-muted">
                            {product.category}
                        </p>

                        <Link
                            href={getProductHref(product)}
                            className="mt-1 inline-block font-display text-base text-brand hover:text-brand-muted"
                        >
                            {product.name}
                        </Link>

                        <p className="mt-2 text-sm font-medium text-brand">
                            {currency}
                            {Number(product.price).toFixed(2)}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}
