import SectionHeading from '@/components/common/SectionHeading';
import Icon from '@/components/UI/Icon';
import Input from '@/components/UI/Input';

export default function PaymentSection({
    paymentMethods,
    selectedPayment,
    onPaymentChange,
}) {
    return (
        <section className="mb-8">
            <SectionHeading
                className="mb-5"
                number="4"
                title="Payment"
                titleClassName="font-display text-xl text-brand sm:text-2xl"
            >
                <p className="flex items-center gap-2 text-xs text-brand-muted">
                    <Icon name="lock" size={14} />
                    All transactions are secure and encrypted.
                </p>
            </SectionHeading>

            <div className="space-y-3">
                {paymentMethods.map((method) => (
                    <label
                        key={method.id}
                        className={`flex cursor-pointer items-start gap-4 border p-4 transition-colors ${
                            selectedPayment === method.id
                                ? 'border-brand bg-brand-light/50'
                                : 'border-brand/15 bg-white hover:border-brand/40'
                        }`}
                    >
                        <Input
                            type="radio"
                            name="payment"
                            value={method.id}
                            checked={selectedPayment === method.id}
                            onChange={() => onPaymentChange(method.id)}
                            className="mt-1 h-4 w-4 shrink-0 accent-brand"
                        />

                        <span>
                            <span className="block text-sm font-medium text-brand">
                                {method.title}
                            </span>
                            <span className="mt-1 block text-xs leading-5 text-brand-muted">
                                {method.description}
                            </span>
                        </span>
                    </label>
                ))}
            </div>
        </section>
    );
}
