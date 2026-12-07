import { Link } from '@inertiajs/react';

import Icon from '@/components/UI/Icon';

function getCustomizationDetails(customization) {
    if (typeof customization === 'string') {
        return customization;
    }

    if (!customization || typeof customization !== 'object') {
        return '';
    }

    return [
        customization.color && `Color: ${customization.color}`,
        customization.size && `Size: ${customization.size}`,
        customization.text && `Personalization: ${customization.text}`,
    ]
        .filter(Boolean)
        .join(' · ');
}

export default function OrderSummary({
    items,
    subtotal,
    shippingPrice,
    total,
    title = 'Your order',
    itemCount,
    sticky = true,
}) {
    const formatPrice = (price) => `€${Number(price).toFixed(2)}`;
    const displayedItemCount =
        itemCount ??
        items.reduce((count, item) => count + Number(item.quantity), 0);

    return (
        <aside
            className={`h-fit border border-brand/10 bg-white p-5 sm:p-7 ${
                sticky ? 'lg:sticky lg:top-8' : ''
            }`}
        >
            <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-2xl text-brand">{title}</h2>

                <span className="flex items-center gap-2 text-xs text-brand-muted">
                    <Icon name="bag" size={16} />
                    {displayedItemCount}{' '}
                    {displayedItemCount === 1 ? 'item' : 'items'}
                </span>
            </div>

            {items.length === 0 ? (
                <div className="py-8 text-center">
                    <p className="text-sm text-brand-muted">
                        Your shopping cart is empty.
                    </p>
                    <Link
                        href="/shop"
                        className="mt-4 inline-block text-xs text-brand underline underline-offset-4"
                    >
                        Continue shopping
                    </Link>
                </div>
            ) : (
                <>
                    <ul className="mb-6 space-y-5">
                        {items.map((item) => {
                            const customization = getCustomizationDetails(
                                item.customization,
                            );

                            return (
                                <li
                                    key={item.id}
                                    className="flex items-center gap-4"
                                >
                                    <div className="relative h-20 w-20 shrink-0 bg-brand-light">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-full w-full object-cover"
                                        />

                                        <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[10px] text-white">
                                            {item.quantity}
                                        </span>
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium text-brand">
                                            {item.name}
                                        </p>

                                        {item.variant && (
                                            <p className="mt-1 text-xs text-brand-muted">
                                                {item.variant}
                                            </p>
                                        )}

                                        {customization && (
                                            <p className="mt-1 text-xs text-brand-muted">
                                                {customization}
                                            </p>
                                        )}
                                    </div>

                                    <span className="text-sm font-medium whitespace-nowrap text-brand">
                                        {formatPrice(
                                            item.price * item.quantity,
                                        )}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="space-y-3 border-t border-brand/10 pt-5 text-sm">
                        <div className="flex justify-between gap-3 text-brand-muted">
                            <span>Subtotal</span>
                            <span>{formatPrice(subtotal)}</span>
                        </div>

                        <div className="flex justify-between gap-3 text-brand-muted">
                            <span>Shipping</span>
                            <span>
                                {Number(shippingPrice) === 0
                                    ? 'Free'
                                    : formatPrice(shippingPrice)}
                            </span>
                        </div>

                        <div className="flex justify-between gap-3 border-t border-brand/10 pt-4 text-lg font-medium text-brand">
                            <span>Total</span>
                            <span>{formatPrice(total)}</span>
                        </div>
                    </div>
                </>
            )}

            <p className="mt-6 text-center text-xs text-brand-muted">
                Need help?{' '}
                <Link
                    href="/contact"
                    className="text-brand underline underline-offset-4"
                >
                    Contact us
                </Link>
            </p>
        </aside>
    );
}
