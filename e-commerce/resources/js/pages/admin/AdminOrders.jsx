import Icon from '@/components/UI/Icon';
import CardList from '@/components/common/admin/CardsLIst';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';
import OrdersTable from '@/components/perPage/admin/orders/OrdersTable';

import { ORDER_STAT_CARDS } from '@/lib/adminData.jsx';
import { useEffect } from 'react';


export default function AdminOrders() {
    useEffect(() => {
        document.title = 'Orders | Northwind Admin';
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
                            title="Orders"
                            subtitle="Track, fulfil and manage every customer order"
                            crumbs={[
                                { label: 'Dashboard', url: '/admin/dashboard' },
                                { label: 'Orders' },
                            ]}
                        >
                            <a
                                href="/admin/reports"
                                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                            >
                                <Icon name="download" size={16} /> Export CSV
                            </a>
                            <a
                                href="/admin/order-detail"
                                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                            >
                                <Icon name="plus" size={16} /> Create order
                            </a>
                        </PageHeading>
                        <CardList cardsList={ORDER_STAT_CARDS} />
                        <OrdersTable />
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
