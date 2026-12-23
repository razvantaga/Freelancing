import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import { useEffect, useState } from 'react';
import CardList from '@/components/common/admin/CardsLIst';
import CustomersHeader from '@/components/perPage/admin/customers/CustomersHeader';
import CustomerGrowth from '@/components/perPage/admin/customers/CustomerGrowth';
import CustomerSegments from '@/components/perPage/admin/customers/CustomerSegments';
import CustomersTable from '@/components/perPage/admin/customers/CustomersTable';
import CustomerModal from '@/components/perPage/admin/customers/CustomerModal';

export default function AdminCustomers({ customers, segments, stats, growth }) {
    // customer is null in add mode.
    const [customerModal, setCustomerModal] = useState({
        isOpen: false,
        customer: null,
    });

    useEffect(() => {
        document.title = 'Customers | Northwind Admin';
    }, []);

    const openCustomerModal = (customer = null) =>
        setCustomerModal({ isOpen: true, customer });

    const closeCustomerModal = () =>
        setCustomerModal({ isOpen: false, customer: null });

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
                        <CustomersHeader
                            onAddCustomer={() => openCustomerModal()}
                        />
                        <CardList cardsList={stats} />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <CustomerGrowth growth={growth} />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <CustomerSegments
                                    segments={segments}
                                    total={customers.length}
                                />
                            </div>
                        </div>

                        <CustomersTable customers={customers} onOpenCustomer={openCustomerModal} />
                    </main>

                    <Footer />
                </div>
            </div>

            <CustomerModal
                key={customerModal.customer?.id ?? ''}
                isOpen={customerModal.isOpen}
                customer={customerModal.customer}
                onClose={closeCustomerModal}
            />
        </>
    );
}
