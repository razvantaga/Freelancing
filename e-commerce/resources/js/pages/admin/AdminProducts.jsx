import CardList from '@/components/common/admin/CardsLIst';
import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import { PRODUCT_STAT_CARDS, TREND_TEXT } from '@/lib/adminData.jsx';
import { useEffect } from 'react';
import ProductsHeader from '@/components/perPage/admin/products/ProductsHeader';
import ProductsTable from '@/components/perPage/admin/products/ProductsTable';

export default function AdminProducts() {
    useEffect(() => {
        document.title = 'Products | Northwind Admin';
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
                <Sidebar activeNav="products" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <ProductsHeader />
                        <CardList cardsList={PRODUCT_STAT_CARDS} />
                        <ProductsTable />
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
