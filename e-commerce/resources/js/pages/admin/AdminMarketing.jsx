import CardList from '@/components/common/admin/CardsLIst';
import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import { CAMPAIGN_CARDS } from '@/lib/adminData.jsx';
import { useEffect } from 'react';
import MarketingHeader from '@/components/perPage/admin/marketing/MarketingHeader';
import CampaignPerformance from '@/components/perPage/admin/marketing/CampaignPerformance';
import ChannelRoi from '@/components/perPage/admin/marketing/ChannelRoi';
import CouponsTable from '@/components/perPage/admin/marketing/CouponsTable';
import CouponForm from '@/components/perPage/admin/marketing/CouponForm';

export default function AdminMarketing() {
    useEffect(() => {
        document.title = 'Campaigns & coupons | Northwind Admin';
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
                <Sidebar activeNav="marketing" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <MarketingHeader />
                        <CardList cardsList={CAMPAIGN_CARDS} />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <CampaignPerformance />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <ChannelRoi />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <CouponsTable />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <CouponForm />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
