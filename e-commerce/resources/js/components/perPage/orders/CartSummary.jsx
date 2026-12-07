import { Link } from '@inertiajs/react';

import Icon from '@/components/UI/Icon';
import { currency } from '@/lib/data';

export default function CartSummary({ subtotal, shipping, discount }) {
    const total = subtotal + shipping - discount;

    return (
        <aside className="bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl text-brand">Order Summary</h2>

            <div className="mt-7 space-y-4 border-b border-brand/10 pb-6 text-sm">
                <div className="flex justify-between gap-4">
                    <span className="text-brand-muted">Subtotal</span>
                    <span className="text-brand tabular-nums">
                        {subtotal.toFixed(2)} {currency}
                    </span>
                </div>

                <div className="flex justify-between gap-4">
                    <span className="text-brand-muted">Shipping</span>
                    <span className="text-brand">
                        {shipping === 0
                            ? 'Calculated at checkout'
                            : `${shipping.toFixed(2)} ${currency}`}
                    </span>
                </div>

                {discount > 0 && (
                    <div className="flex justify-between gap-4">
                        <span className="text-brand-muted">Discount</span>
                        <span className="text-green-700">
                            -{discount.toFixed(2)} {currency}
                        </span>
                    </div>
                )}
            </div>

            <div className="flex items-center justify-between py-6">
                <span className="font-medium text-brand">Estimated total</span>
                <span className="text-xl font-medium text-brand tabular-nums">
                    {total.toFixed(2)} {currency}
                </span>
            </div>

            <p className="mb-6 text-xs leading-5 text-brand-muted">
                Taxes and shipping costs are calculated at checkout.
            </p>

            <Link
                href="/checkout"
                className="flex w-full items-center justify-center gap-3 bg-brand px-6 py-4 text-xs tracking-[0.14em] text-white uppercase transition-colors hover:bg-brand/85"
            >
                Proceed to checkout
                <Icon name="arrowRight" size={16} />
            </Link>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-brand-muted">
                <Icon name="lock" size={14} />
                Secure checkout
            </div>
        </aside>
    );
}
