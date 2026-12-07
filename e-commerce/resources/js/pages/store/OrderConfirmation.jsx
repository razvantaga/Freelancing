import { useEffect, useState } from 'react';

import Breadcrumb from '@/components/common/Breadcrumb';
import ConfirmationMessage from '@/components/perPage/orders/ConfirmationMessage';
import OrderDetails from '@/components/perPage/orders/OrderDetails';
import StoreLayout from '@/layouts/StoreLayout';
import { demoOrder } from '@/lib/data';
import { clearDemoOrder, readDemoOrder } from '@/lib/storefrontCheckout';

export default function OrderConfirmation({ order: serverOrder }) {
    const [order, setOrder] = useState(serverOrder ?? null);

    useEffect(() => {
        if (serverOrder == null) {
            setOrder(readDemoOrder() ?? demoOrder);
        }
    }, [serverOrder]);

    return (
        <StoreLayout
            activePage="order-confirmation"
            className="min-h-screen bg-brand-background text-brand"
        >
            <main className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
                <div className="mx-auto max-w-[1200px]">
                    <Breadcrumb
                        page="Order confirmation"
                        className="mb-8"
                        listClassName="flex flex-wrap items-center text-xs text-brand-muted"
                    />

                    {order ? (
                        <>
                            <ConfirmationMessage
                                order={order}
                                onContinueShopping={clearDemoOrder}
                            />

                            <OrderDetails order={order} />
                        </>
                    ) : (
                        <p
                            role="status"
                            className="py-16 text-center text-sm text-brand-muted"
                        >
                            Loading order confirmation...
                        </p>
                    )}
                </div>
            </main>
        </StoreLayout>
    );
}
