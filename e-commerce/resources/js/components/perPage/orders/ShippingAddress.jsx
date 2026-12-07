import Icon from '@/components/UI/Icon';

export default function ShippingAddress({ address }) {
    return (
        <section>
            <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center bg-brand-light text-brand">
                    <Icon name="box" size={17} />
                </div>

                <h3 className="font-display text-xl text-brand">
                    Shipping address
                </h3>
            </div>

            <address className="space-y-1 text-sm leading-6 text-brand-muted not-italic">
                <p className="font-medium text-brand">
                    {address.firstName} {address.lastName}
                </p>

                <p>{address.address}</p>

                {address.address2 && <p>{address.address2}</p>}

                <p>
                    {address.postalCode} {address.city}
                </p>

                <p>{address.country}</p>

                {address.phone && <p className="pt-2">{address.phone}</p>}
            </address>
        </section>
    );
}
