import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import { REPORT_CARDS } from '@/lib/adminData.jsx';
import { useEffect } from 'react';
import CardList from '@/components/common/admin/CardsLIst';
import ReportsHeader from '@/components/perPage/admin/overview/ReportsHeader';
import ProfitChart from '@/components/perPage/admin/overview/ProfitChart';
import ExpenseBreakdown from '@/components/perPage/admin/overview/ExpenseBreakdown';
import MonthlySummary from '@/components/perPage/admin/overview/MonthlySummary';
import ReportDownloads from '@/components/perPage/admin/overview/ReportDownloads';

export default function AdminReports() {
    useEffect(() => {
        document.title = 'Reports | Northwind Admin';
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
                <Sidebar activeNav="reports" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <ReportsHeader />
                        <CardList cardsList={REPORT_CARDS} />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <ProfitChart />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <ExpenseBreakdown />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-w-0 min-[1200px]:col-span-7">
                                <MonthlySummary />
                            </div>
                            <div className="col-span-12 min-w-0 min-[1200px]:col-span-5">
                                <ReportDownloads />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
