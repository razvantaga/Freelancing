import PanelHeader from "@/components/common/admin/PanelHeader";
import StatusBadge from "@/components/common/admin/StatusBadge";
import Icon from "@/components/UI/Icon";

export default function PaymentSummary() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="orderPaymentTitle"
        >
            <PanelHeader title="Payment" id="orderPaymentTitle">
                <StatusBadge status="Paid" />
            </PanelHeader>

            <div className="p-6">
                <dl className="mb-4 text-sm">
                    <div className="flex justify-between gap-4 py-1">
                        <dt className="font-normal text-brand-muted">
                            Subtotal (4 items)
                        </dt>
                        <dd className="mb-0 font-semibold">$76.60</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1">
                        <dt className="font-normal text-brand-muted">
                            Personalization fee
                        </dt>
                        <dd className="mb-0 font-semibold">$6.00</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1">
                        <dt className="font-normal text-brand-muted">
                            Shipping
                        </dt>
                        <dd className="mb-0 font-semibold">$9.90</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1">
                        <dt className="font-normal text-brand-muted">
                            Discount{' '}
                            <span className="inline-flex items-center bg-accent/10 px-2 py-1 text-xs font-medium text-accent">
                                WELCOME10
                            </span>
                        </dt>
                        <dd className="mb-0 font-semibold text-success">
                            −$5.80
                        </dd>
                    </div>
                    <div className="mt-2 flex justify-between gap-4 border-t border-brand/10 pt-2 font-display text-2xl">
                        <dt>Total</dt>
                        <dd className="mb-0">$86.70</dd>
                    </div>
                </dl>

                <div className="flex items-center gap-4 bg-brand-light/30 p-4">
                    <span className="inline-flex shrink-0 bg-primary/10 p-2 text-brand">
                        <Icon name="credit-card" size={16} />
                    </span>
                    <div className="text-sm">
                        <p className="mb-0 font-semibold">Visa ending 4242</p>
                        <p className="mb-0 text-brand-muted">
                            Captured Nov 23, 09:14
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-danger py-2.5 text-xs font-medium tracking-[0.12em] text-danger uppercase transition-colors hover:bg-danger/10 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                    <Icon name="refresh" size={16} /> Issue refund
                </button>
            </div>
        </section>
    );
}