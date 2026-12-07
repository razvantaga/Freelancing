import Icon from '@/components/UI/Icon';

export default function PaymentDelivery({ payment, delivery }) {
    return (
        <section>
            <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center bg-brand-light text-brand">
                    <Icon name="lock" size={17} />
                </div>

                <h3 className="font-display text-xl text-brand">
                    Payment & delivery
                </h3>
            </div>

            <div className="space-y-5 text-sm">
                <div>
                    <p className="mb-1 text-xs tracking-[0.12em] text-brand-muted uppercase">
                        Payment method
                    </p>

                    <p className="font-medium text-brand">{payment.method}</p>

                    <p className="mt-1 text-xs text-brand-muted">
                        {payment.status}
                    </p>
                </div>

                <div>
                    <p className="mb-1 text-xs tracking-[0.12em] text-brand-muted uppercase">
                        Delivery method
                    </p>

                    <p className="font-medium text-brand">{delivery.method}</p>

                    <p className="mt-1 text-xs text-brand-muted">
                        {delivery.estimate}
                    </p>
                </div>
            </div>
        </section>
    );
}
