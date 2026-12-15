import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import { KPI_CARDS } from '@/lib/adminData.jsx';
import { useEffect } from 'react';
import CardList from '@/components/common/admin/CardsLIst';
import WelcomeBanner from '@/components/perPage/admin/overview/WelcomeBanner';
import RevenueChart from '@/components/perPage/admin/overview/RevenueChart';
import SalesByCategory from '@/components/perPage/admin/overview/SalesByCategory';
import RecentOrders from '@/components/perPage/admin/overview/RecentOrders';
import TopProducts from '@/components/perPage/admin/overview/TopProducts';
import PersonalizationMix from '@/components/perPage/admin/overview/PersonalizationMix';
import ActivityFeed from '@/components/perPage/admin/overview/ActivityFeed';


export default function AdminDashboard() {
    useEffect(() => {
        document.title = 'Dashboard | Northwind Admin';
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
                <Sidebar activeNav="dashboard" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <WelcomeBanner />
                        <CardList cardsList={KPI_CARDS} />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <RevenueChart />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <SalesByCategory />
                            </div>
                        </div>

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <RecentOrders />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <TopProducts />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <PersonalizationMix />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <ActivityFeed />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
