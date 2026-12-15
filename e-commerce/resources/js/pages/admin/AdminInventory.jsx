import CardList from '@/components/common/admin/CardsLIst';
import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import { STAT_CARDS } from '@/lib/adminData.jsx';
import { useEffect } from 'react';
import InventoryHeader from '@/components/perPage/admin/products/InventoryHeader';
import StockMovement from '@/components/perPage/admin/products/StockMovement';
import StockAlerts from '@/components/perPage/admin/products/StockAlerts';
import StockTable from '@/components/perPage/admin/products/StockTable';

export default function AdminInventory() {
    useEffect(() => {
        document.title = 'Inventory | Northwind Admin';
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
                <Sidebar activeNav="inventory" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <InventoryHeader />
                        <CardList cardsList={STAT_CARDS} />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <StockMovement />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <StockAlerts />
                            </div>
                        </div>

                        <StockTable />
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
