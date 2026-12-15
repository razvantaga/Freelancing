import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import { TRAFFIC_CARDS } from '@/lib/adminData.jsx';
import { useEffect } from 'react';
import CardList from '@/components/common/admin/CardsLIst';
import AnalyticsToolbar from '@/components/perPage/admin/overview/AnalyticsToolbar';
import SessionsChart from '@/components/perPage/admin/overview/SessionsChart';
import TrafficSources from '@/components/perPage/admin/overview/TrafficSources';
import ConversionFunnel from '@/components/perPage/admin/overview/ConversionFunnel';
import OrdersHeatmap from '@/components/perPage/admin/overview/OrdersHeatmap';
import TopCountries from '@/components/perPage/admin/overview/TopCountries';
import DeviceSplit from '@/components/perPage/admin/overview/DeviceSplit';


export default function AdminAnalytics() {
    useEffect(() => {
        document.title = 'Analytics | Northwind Admin';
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
                <Sidebar activeNav="analytics" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <AnalyticsToolbar />
                        <CardList cardsList={TRAFFIC_CARDS} />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <SessionsChart />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <TrafficSources />
                            </div>
                        </div>

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-5">
                                <ConversionFunnel />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-7">
                                <OrdersHeatmap />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <TopCountries />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <DeviceSplit />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
