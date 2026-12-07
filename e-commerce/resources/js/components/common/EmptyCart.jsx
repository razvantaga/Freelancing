import { Link } from '@inertiajs/react';

import Icon from '@/components/UI/Icon';

export default function EmptyCart() {
    return (
        <div className="flex flex-col items-center py-20 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-light text-brand">
                <Icon name="bag" size={32} />
            </div>

            <h2 className="font-display text-3xl text-brand">
                Your cart is empty
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-brand-muted">
                Looks like you haven't added anything to your cart yet. Discover
                our collection and find something special.
            </p>

            <Link
                href="/shop"
                className="mt-8 inline-flex items-center gap-3 bg-brand px-8 py-4 text-xs tracking-[0.14em] text-white uppercase transition-colors hover:bg-brand/85"
            >
                Continue shopping
                <Icon name="arrowRight" size={16} />
            </Link>
        </div>
    );
}
