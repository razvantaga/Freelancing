import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import { useEffect } from 'react';
import ProductEditHeader from '@/components/perPage/admin/products/ProductEditHeader';
import GeneralInfo from '@/components/perPage/admin/products/GeneralInfo';
import Media from '@/components/perPage/admin/products/Media';
import PricingInventory from '@/components/perPage/admin/products/PricingInventory';
import PersonalizationSettings from '@/components/perPage/admin/products/PersonalizationSettings';
import PublishPanel from '@/components/perPage/admin/products/PublishPanel';
import Organization from '@/components/perPage/admin/products/Organization';
import ProductPerformance from '@/components/perPage/admin/products/ProductPerformance';

export default function AdminProductEdit() {
    useEffect(() => {
        document.title = 'Edit product | Northwind Admin';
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
                        <ProductEditHeader />

                        <form
                            id="productEditForm"
                            action="/admin/products"
                            method="post"
                            encType="multipart/form-data"
                        >
                            <div className="grid grid-cols-12 gap-6">
                                <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-8">
                                    <GeneralInfo />
                                    <Media />
                                    <PricingInventory />
                                    <PersonalizationSettings />
                                </div>
                                <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-4">
                                    <PublishPanel />
                                    <Organization />
                                    <ProductPerformance />
                                </div>
                            </div>
                        </form>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
