import { Link } from '@inertiajs/react';

import PageHeader from '@/components/common/PageHeader';
import Icon from '@/components/UI/Icon';

export default function ConfirmationMessage({ order, onContinueShopping }) {
    const isDemo = order.isDemo === true;

    return (
        <PageHeader
            ariaLabelledby="confirmationTitle"
            titleId="confirmationTitle"
            className="py-12 text-center sm:py-16 lg:py-20"
            headingClassName="mx-auto max-w-2xl"
            eyebrow={
                isDemo
                    ? 'Browser-only checkout demo'
                    : 'Order successfully placed'
            }
            eyebrowClassName="mb-4 text-[10px] tracking-[0.2em] text-brand-muted uppercase"
            title={
                isDemo
                    ? 'Your demo order is ready'
                    : 'Thank you for your order!'
            }
            titleClassName="mx-auto max-w-2xl font-display text-4xl leading-tight text-brand sm:text-5xl"
            description={
                isDemo ? (
                    <>
                        Demo order{' '}
                        <strong className="font-medium text-brand">
                            #{order.number}
                        </strong>{' '}
                        is ready to preview.
                    </>
                ) : (
                    <>
                        Order{' '}
                        <strong className="font-medium text-brand">
                            #{order.number}
                        </strong>{' '}
                        has been placed.
                    </>
                )
            }
            descriptionClassName="mt-5 text-sm text-brand-muted sm:text-base"
            footer={
                <>
                    <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-brand-muted">
                        {isDemo
                            ? 'This is a demo only. No order was sent to Laravel, no email was sent, and no payment was processed.'
                            : `A confirmation email will be sent to ${order.email}. We will let you know when your parcel ships.`}
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        {!isDemo && (
                            <Link
                                href="/account"
                                className="inline-flex items-center justify-center gap-3 bg-brand px-7 py-4 text-xs tracking-[0.13em] text-white uppercase transition-colors hover:bg-brand/85"
                            >
                                View order status
                                <Icon name="arrow" size={16} />
                            </Link>
                        )}

                        <Link
                            href="/shop"
                            onClick={isDemo ? onContinueShopping : undefined}
                            className="inline-flex items-center justify-center border border-brand/20 px-7 py-4 text-xs tracking-[0.13em] text-brand uppercase transition-colors hover:border-brand hover:bg-white"
                        >
                            Continue shopping
                        </Link>
                    </div>
                </>
            }
        >
            <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-brand">
                <Icon name="check" size={32} />
            </div>
        </PageHeader>
    );
}
