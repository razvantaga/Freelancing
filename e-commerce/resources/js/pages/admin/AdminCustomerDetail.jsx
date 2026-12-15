import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import { useEffect } from 'react';
import CustomerDetailHeader from '@/components/perPage/admin/customers/CustomerDetailHeader';
import ProfileCard from '@/components/perPage/admin/customers/ProfileCard';
import FavouriteProducts from '@/components/perPage/admin/customers/FavouriteProducts';
import CustomerKpis from '@/components/perPage/admin/customers/CustomerKpis';
import SpendingChart from '@/components/perPage/admin/customers/SpendingChart';
import CustomerOrders from '@/components/perPage/admin/customers/CustomerOrders';

export default function AdminCustomerDetail() {
    useEffect(() => {
        document.title = 'Maria Ionescu | Northwind Admin';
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
                <Sidebar activeNav="customers" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <CustomerDetailHeader />

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-4">
                                <ProfileCard />
                                <FavouriteProducts />
                            </div>
                            <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-8">
                                <CustomerKpis />
                                <SpendingChart />
                                <CustomerOrders />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
