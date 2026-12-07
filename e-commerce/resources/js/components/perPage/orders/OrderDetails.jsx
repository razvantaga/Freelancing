import OrderSummary from '@/components/perPage/orders/OrderSummary';
import PaymentDelivery from '@/components/perPage/orders/PaymentDelivery';
import ShippingAddress from '@/components/perPage/orders/ShippingAddress';
import Icon from '@/components/UI/Icon';

export default function OrderDetails({ order }) {
    return (
        <section
            aria-labelledby="orderNumberTitle"
            className="mx-auto max-w-[820px] pb-16"
        >
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-brand/10 bg-white p-5 sm:p-8">
                <div>
                    <p className="mb-1 text-[10px] tracking-[0.15em] text-brand-muted uppercase">
                        Order number
                    </p>

                    <h2
                        id="orderNumberTitle"
                        className="font-display text-2xl text-brand"
                    >
                        #{order.number}
                    </h2>
                </div>

                <span className="inline-flex items-center gap-2 bg-brand-light px-3 py-2 text-xs text-brand">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    {order.status}
                </span>
            </div>

            <OrderSummary
                items={order.items}
                subtotal={order.subtotal}
                shippingPrice={order.shipping}
                total={order.total}
                title="Order details"
                itemCount={order.items.reduce(
                    (total, item) => total + Number(item.quantity),
                    0,
                )}
                sticky={false}
            />

            <div className="mt-8 grid grid-cols-1 gap-8 border border-brand/10 bg-white p-5 sm:grid-cols-2 sm:p-8 lg:p-10">
                <ShippingAddress address={order.shippingAddress} />

                <PaymentDelivery
                    payment={order.payment}
                    delivery={order.delivery}
                />
            </div>

            <div className="mt-6 flex items-start gap-3 bg-brand-light/60 p-5">
                <Icon name="mail" size={19} />

                <div>
                    <p className="text-sm font-medium text-brand">
                        {order.isDemo
                            ? 'Demo checkout only'
                            : 'Keep an eye on your inbox'}
                    </p>

                    <p className="mt-1 text-xs leading-6 text-brand-muted">
                        {order.isDemo
                            ? 'No confirmation email or delivery updates will be sent.'
                            : `Your order confirmation and future delivery updates will be sent to ${order.email}.`}
                    </p>
                </div>
            </div>
        </section>
    );
}
