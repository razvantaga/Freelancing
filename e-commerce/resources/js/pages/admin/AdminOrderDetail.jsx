import Icon from '@/components/UI/Icon';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import Sidebar from '@/components/common/admin/Sidebar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Topbar from '@/components/common/admin/Topbar';
import CustomerCard from '@/components/perPage/admin/orders/CustomerCard';
import OrderItems from '@/components/perPage/admin/orders/OrderItems';
import OrderPersonalization from '@/components/perPage/admin/orders/OrderPersonalization';
import OrderTimeline from '@/components/perPage/admin/orders/OrderTimeline';
import PaymentSummary from '@/components/perPage/admin/orders/PaymentSummary';

import { useEffect } from 'react';

export default function AdminOrderDetail() {
    useEffect(() => {
        document.title = 'Order #NW-10482 | Northwind Admin';
    }, []);

    return (
        <>
            <a
                className="sr-only absolute top-0 left-0 z-30 m-2 inline-flex items-center bg-brand px-4 py-2 text-xs font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
                href="#dashboard-content"
            >
                Skip to content
            </a>

            <div
                className="flex min-h-screen overflow-x-clip"
                data-dashboard=""
            >
                <Sidebar activeNav="orders" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <PageHeading
                            title="Order #NW-10482"
                            subtitle="Placed on Nov 23, 2026 at 09:14 · Online store"
                            crumbs={[
                                { label: 'Dashboard', url: '/admin/dashboard' },
                                { label: 'Orders', url: '/admin/orders' },
                                { label: '#NW-10482' },
                            ]}
                        >
                            <StatusBadge status="Processing" />
                            <button
                                type="button"
                                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                            >
                                <Icon name="printer" size={16} /> Print invoice
                            </button>
                            <button
                                type="button"
                                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                            >
                                <Icon name="truck" size={16} /> Mark as shipped
                            </button>
                        </PageHeading>

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-8">
                                <OrderItems />
                                <OrderPersonalization />
                                <OrderTimeline />
                            </div>
                            <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-4">
                                <CustomerCard />
                                <PaymentSummary />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
