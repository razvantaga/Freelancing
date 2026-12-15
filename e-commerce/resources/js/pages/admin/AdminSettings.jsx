import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import { useEffect, useState } from 'react';
import SettingsHeader from '@/components/perPage/admin/settings/SettingsHeader';
import SettingsNav from '@/components/perPage/admin/settings/SettingsNav';
import GeneralSettings from '@/components/perPage/admin/settings/GeneralSettings';
import ShippingSettings from '@/components/perPage/admin/settings/ShippingSettings';
import PaymentSettings from '@/components/perPage/admin/settings/PaymentSettings';
import NotificationSettings from '@/components/perPage/admin/settings/NotificationSettings';

export default function AdminSettings() {
    const [activeSection, setActiveSection] = useState('general');

    useEffect(() => {
        document.title = 'Settings | Northwind Admin';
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
                <Sidebar activeNav="settings" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <SettingsHeader />

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[992px]:col-span-4 min-[1200px]:col-span-3">
                                <SettingsNav
                                    activeSection={activeSection}
                                    onSelect={setActiveSection}
                                />
                            </div>
                            <div className="col-span-12 min-[992px]:col-span-8 min-[1200px]:col-span-9">
                                <div className="min-w-0">
                                    {activeSection === 'general' && (
                                        <GeneralSettings />
                                    )}
                                    {activeSection === 'shipping' && (
                                        <ShippingSettings />
                                    )}
                                    {activeSection === 'payments' && (
                                        <PaymentSettings />
                                    )}
                                    {activeSection === 'notifications' && (
                                        <NotificationSettings />
                                    )}
                                </div>
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
