import { router } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';

import Breadcrumb from '@/components/common/Breadcrumb';
import PageHeader from '@/components/common/PageHeader';
import AddressSection from '@/components/perPage/orders/AddressSection';
import ContactSection from '@/components/perPage/orders/ContactSection';
import OrderSummary from '@/components/perPage/orders/OrderSummary';
import PaymentSection from '@/components/perPage/orders/PaymentSection';
import ShippingSection from '@/components/perPage/orders/ShippingSection';
import TermsSection from '@/components/perPage/orders/TermsSection';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import StoreLayout from '@/layouts/StoreLayout';
import {
    checkoutBreadcrumbItems,
    checkoutCountries,
    checkoutPaymentMethods,
    checkoutShippingMethods,
    initialCartItems,
    initialCheckoutFormData,
} from '@/lib/data';
import {
    clearDemoOrder,
    readCartItems,
    saveCartItems,
    saveDemoOrder,
} from '@/lib/storefrontCheckout';

export default function Checkout({ cartItems: serverCartItems }) {
    const [localCartItems, setLocalCartItems] = useState(initialCartItems);
    const [cartReady, setCartReady] = useState(false);
    const [formData, setFormData] = useState(initialCheckoutFormData);
    const [selectedShipping, setSelectedShipping] = useState('standard');
    const [selectedPayment, setSelectedPayment] = useState('card');
    const [acceptedTerms, setAcceptedTerms] = useState(false);

    useEffect(() => {
        if (serverCartItems == null) {
            setLocalCartItems(readCartItems(initialCartItems));
            clearDemoOrder();
        }

        setCartReady(true);
    }, [serverCartItems]);

    useEffect(() => {
        if (serverCartItems == null && cartReady) {
            saveCartItems(localCartItems);
        }
    }, [cartReady, localCartItems, serverCartItems]);

    const items = serverCartItems ?? localCartItems;
    const itemCount = items.reduce(
        (count, item) => count + Number(item.quantity),
        0,
    );

    const subtotal = useMemo(
        () =>
            items.reduce(
                (total, item) =>
                    total + Number(item.price) * Number(item.quantity),
                0,
            ),
        [items],
    );

    const shippingPrice =
        checkoutShippingMethods.find((method) => method.id === selectedShipping)
            ?.price ?? 0;

    const total = subtotal + shippingPrice;

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!cartReady || items.length === 0 || !acceptedTerms) {
            return;
        }

        const shippingMethod = checkoutShippingMethods.find(
            (method) => method.id === selectedShipping,
        );
        const paymentMethod = checkoutPaymentMethods.find(
            (method) => method.id === selectedPayment,
        );

        if (!shippingMethod || !paymentMethod) {
            throw new Error('The selected checkout option is unavailable.');
        }

        const country = checkoutCountries.find(
            (option) => option.value === formData.country,
        );

        const order = {
            number: `DEMO-${Date.now()}`,
            status: 'Demo only',
            isDemo: true,
            createdAt: new Date().toISOString(),
            email: formData.email,
            items,
            subtotal,
            shipping: shippingMethod.price,
            total: subtotal + shippingMethod.price,
            shippingAddress: {
                firstName: formData.firstName,
                lastName: formData.lastName,
                address: formData.address,
                address2: formData.address2,
                postalCode: formData.postalCode,
                city: formData.city,
                country: country?.label ?? formData.country,
                phone: formData.phone,
            },
            payment: {
                method: paymentMethod.title,
                status: 'Not processed - demo only',
            },
            delivery: {
                method: shippingMethod.title,
                estimate: shippingMethod.description,
            },
        };

        saveDemoOrder(order);

        if (serverCartItems == null) {
            setLocalCartItems([]);
            saveCartItems([]);
        }

        router.visit('/checkout/success');
    };

    return (
        <StoreLayout
            activePage="checkout"
            cartCount={itemCount}
            className="min-h-screen bg-brand-background text-brand"
        >
            <main className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
                <div className="mx-auto max-w-[1200px]">
                    <PageHeader
                        className="mb-10"
                        title="Checkout"
                        titleClassName="font-display text-4xl text-brand sm:text-5xl"
                        description="Complete your details to preview a demo order."
                        descriptionClassName="mt-3 text-sm text-brand-muted"
                    >
                        <Breadcrumb
                            items={checkoutBreadcrumbItems}
                            className="mb-8"
                            listClassName="flex flex-wrap items-center text-xs text-brand-muted"
                        />
                    </PageHeader>

                    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
                        <div className="lg:col-span-7">
                            <form id="checkoutForm" onSubmit={handleSubmit}>
                                <ContactSection
                                    formData={formData}
                                    onChange={handleChange}
                                />

                                <AddressSection
                                    countries={checkoutCountries}
                                    formData={formData}
                                    onChange={handleChange}
                                />

                                <ShippingSection
                                    shippingMethods={checkoutShippingMethods}
                                    selectedShipping={selectedShipping}
                                    onShippingChange={setSelectedShipping}
                                />

                                <PaymentSection
                                    paymentMethods={checkoutPaymentMethods}
                                    selectedPayment={selectedPayment}
                                    onPaymentChange={setSelectedPayment}
                                />

                                <TermsSection
                                    accepted={acceptedTerms}
                                    onChange={(event) =>
                                        setAcceptedTerms(event.target.checked)
                                    }
                                />

                                <Button
                                    type="submit"
                                    disabled={!cartReady || items.length === 0}
                                    className="flex w-full items-center justify-center gap-3 bg-brand px-6 py-4 text-xs tracking-[0.15em] text-white uppercase transition-colors hover:bg-brand/85 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <Icon name="lock" size={17} />
                                    Create demo order
                                    <Icon name="arrow" size={17} />
                                </Button>

                                <p className="mt-4 text-center text-xs leading-5 text-brand-muted">
                                    Demo only: no order is sent to Laravel, and
                                    no payment is processed.
                                </p>
                            </form>
                        </div>

                        <div className="lg:col-span-5">
                            <OrderSummary
                                items={items}
                                subtotal={subtotal}
                                shippingPrice={shippingPrice}
                                total={total}
                            />
                        </div>
                    </div>
                </div>
            </main>
        </StoreLayout>
    );
}
