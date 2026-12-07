import SectionHeading from '@/components/common/SectionHeading';
import Input from '@/components/UI/Input';

export default function ShippingSection({
    selectedShipping,
    onShippingChange,
    shippingMethods,
}) {
    return (
        <section className="mb-12">
            <SectionHeading
                className="mb-5"
                number="3"
                title="Shipping method"
                titleClassName="font-display text-xl text-brand sm:text-2xl"
            />

            <div className="space-y-3">
                {shippingMethods.map((method) => (
                    <label
                        key={method.id}
                        className={`flex cursor-pointer items-center gap-4 border p-4 transition-colors ${
                            selectedShipping === method.id
                                ? 'border-brand bg-brand-light/50'
                                : 'border-brand/15 bg-white hover:border-brand/40'
                        }`}
                    >
                        <Input
                            type="radio"
                            name="shipping"
                            value={method.id}
                            checked={selectedShipping === method.id}
                            onChange={() => onShippingChange(method.id)}
                            className="h-4 w-4 shrink-0 accent-brand"
                        />

                        <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium text-brand">
                                {method.title}
                            </span>
                            <span className="mt-1 block text-xs text-brand-muted">
                                {method.description}
                            </span>
                        </span>

                        <span className="text-sm font-medium text-brand">
                            {method.price === 0
                                ? 'Free'
                                : `€${method.price.toFixed(2)}`}
                        </span>
                    </label>
                ))}
            </div>
        </section>
    );
}
