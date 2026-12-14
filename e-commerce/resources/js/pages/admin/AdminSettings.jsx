import Icon from '@/components/UI/Icon';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import PanelHeader from '@/components/common/admin/PanelHeader';
import Sidebar from '@/components/common/admin/Sidebar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Topbar from '@/components/common/admin/Topbar';













import { NOTIFICATION_EVENTS, PAYMENT_PROVIDERS, SETTINGS_TABS, SHIPPING_ZONES } from '@/lib/adminData.jsx';
import React, { useEffect, useState } from 'react';
import { adminColorClasses } from '../../lib/adminStyles';



















function SettingsHeader() {
    return (
        <PageHeading
            title="Settings"
            subtitle="Store details, shipping, payments and notifications"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Settings' },
            ]}
        />
    );
}

function SettingsNav({ activeSection, onSelect }) {
    return (
        <nav
            className="dash-sticky min-w-0 border border-brand/10 bg-white text-brand"
            aria-label="Settings sections"
        >
            <div
                className="divide-y divide-y-0 divide-brand/10 overflow-hidden border border-0 border-brand/10"
                role="tablist"
                aria-orientation="vertical"
            >
                {SETTINGS_TABS.map((tab) => (
                    <button
                        type="button"
                        className={`flex w-full items-center gap-4 px-4 py-3 text-left transition-colors py-3${activeSection === tab.id ? 'bg-brand text-white' : 'hover:bg-brand-light/30'}`}
                        id={`${tab.id}SettingsTab`}
                        role="tab"
                        aria-controls={`${tab.id}Settings`}
                        aria-selected={activeSection === tab.id}
                        onClick={() => onSelect(tab.id)}
                        key={tab.id}
                    >
                        <span
                            className={`inline-flex shrink-0 p-2 ${activeSection === tab.id ? 'bg-white/10 text-white' : 'bg-primary/10 text-brand'}`}
                        >
                            <Icon name={tab.icon} size={16} />
                        </span>
                        <span>
                            <span className="block font-semibold">
                                {tab.label}
                            </span>
                            <span className="block text-sm opacity-75">
                                {tab.description}
                            </span>
                        </span>
                    </button>
                ))}
            </div>
        </nav>
    );
}

function GeneralSettings() {
    return (
        <section
            className="block"
            id="generalSettings"
            role="tabpanel"
            aria-labelledby="generalSettingsTab"
            tabIndex="0"
        >
            <form
                className="min-w-0 border border-brand/10 bg-white text-brand"
                action="/admin/settings"
                method="post"
            >
                <PanelHeader
                    title="Store details"
                    subtitle="Shown on invoices, emails and the storefront"
                    id="generalSettingsTitle"
                />

                <div className="p-6">
                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-12 min-[768px]:col-span-6">
                            <label
                                htmlFor="storeName"
                                className="mb-1.5 block text-sm font-medium text-brand"
                            >
                                Store name
                            </label>
                            <input
                                type="text"
                                className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                id="storeName"
                                name="store_name"
                                defaultValue="Northwind"
                                required
                            />
                        </div>
                        <div className="col-span-12 min-[768px]:col-span-6">
                            <label
                                htmlFor="storeEmail"
                                className="mb-1.5 block text-sm font-medium text-brand"
                            >
                                Contact email
                            </label>
                            <input
                                type="email"
                                className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                id="storeEmail"
                                name="store_email"
                                defaultValue="hello@example.com"
                                required
                            />
                        </div>
                        <div className="col-span-12 min-[768px]:col-span-6">
                            <label
                                htmlFor="storePhone"
                                className="mb-1.5 block text-sm font-medium text-brand"
                            >
                                Phone
                            </label>
                            <input
                                type="tel"
                                className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                id="storePhone"
                                name="store_phone"
                                defaultValue="+40 721 000 000"
                            />
                        </div>
                        <div className="col-span-12 min-[768px]:col-span-6">
                            <label
                                htmlFor="storeVat"
                                className="mb-1.5 block text-sm font-medium text-brand"
                            >
                                VAT number
                            </label>
                            <input
                                type="text"
                                className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                id="storeVat"
                                name="store_vat"
                                defaultValue="RO00000000"
                            />
                        </div>
                        <div className="col-span-12">
                            <label
                                htmlFor="storeAddress"
                                className="mb-1.5 block text-sm font-medium text-brand"
                            >
                                Business address
                            </label>
                            <input
                                type="text"
                                className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                id="storeAddress"
                                name="store_address"
                                defaultValue="Str. Exemplu 1, 010101 Bucharest, Romania"
                            />
                        </div>
                        <div className="col-span-12 min-[1200px]:col-span-4">
                            <label
                                htmlFor="storeCurrency"
                                className="mb-1.5 block text-sm font-medium text-brand"
                            >
                                Currency
                            </label>
                            <div className="relative">
                                <select
                                    className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                                    id="storeCurrency"
                                    name="currency"
                                    defaultValue="USD"
                                >
                                    <option value="USD">USD ($)</option>
                                    <option value="EUR">EUR (€)</option>
                                    <option value="RON">RON (lei)</option>
                                </select>
                                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                                    <Icon name="chevron-down" size={16} />
                                </span>
                            </div>
                        </div>
                        <div className="col-span-12 min-[1200px]:col-span-4">
                            <label
                                htmlFor="storeTimezone"
                                className="mb-1.5 block text-sm font-medium text-brand"
                            >
                                Timezone
                            </label>
                            <div className="relative">
                                <select
                                    className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                                    id="storeTimezone"
                                    name="timezone"
                                    defaultValue="Europe/Bucharest"
                                >
                                    <option value="Europe/Bucharest">
                                        Europe/Bucharest
                                    </option>
                                    <option value="Europe/London">
                                        Europe/London
                                    </option>
                                    <option value="UTC">UTC</option>
                                </select>
                                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                                    <Icon name="chevron-down" size={16} />
                                </span>
                            </div>
                        </div>
                        <div className="col-span-12 min-[1200px]:col-span-4">
                            <label
                                htmlFor="storeLanguage"
                                className="mb-1.5 block text-sm font-medium text-brand"
                            >
                                Admin language
                            </label>
                            <div className="relative">
                                <select
                                    className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                                    id="storeLanguage"
                                    name="language"
                                    defaultValue="en"
                                >
                                    <option value="en">English</option>
                                    <option value="ro">Romanian</option>
                                </select>
                                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                                    <Icon name="chevron-down" size={16} />
                                </span>
                            </div>
                        </div>
                        <div className="col-span-12">
                            <div className="flex items-center gap-2">
                                <input
                                    className="h-4 w-4 accent-brand"
                                    type="checkbox"
                                    role="switch"
                                    id="storeMaintenance"
                                    name="maintenance"
                                />
                                <label
                                    className="text-sm text-brand"
                                    htmlFor="storeMaintenance"
                                >
                                    Maintenance mode (storefront shows a “back
                                    soon” page)
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-brand/10 bg-transparent px-4 py-3 py-4 text-right">
                    <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-5 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                        Save changes
                    </button>
                </div>
            </form>
        </section>
    );
}

function ShippingSettings() {
    return (
        <section
            id="shippingSettings"
            role="tabpanel"
            aria-labelledby="shippingSettingsTab"
            tabIndex="0"
        >
            <div className="mb-6 min-w-0 border border-brand/10 bg-white text-brand">
                <PanelHeader
                    title="Shipping zones"
                    subtitle="Where you ship and how much it costs"
                    id="shippingZonesTitle"
                >
                    <button
                        type="button"
                        className="inline-flex items-center justify-center gap-1 gap-2 border border-brand/15 px-3 py-1.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                        <Icon name="plus" size={14} /> Add zone
                    </button>
                </PanelHeader>

                <div className="overflow-x-auto">
                    <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                        <caption className="sr-only">Shipping zones</caption>
                        <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                            <tr>
                                <th scope="col">Zone</th>
                                <th
                                    scope="col"
                                    className="hidden min-[768px]:table-cell"
                                >
                                    Methods
                                </th>
                                <th scope="col">Rate</th>
                                <th
                                    scope="col"
                                    className="hidden min-[768px]:table-cell"
                                >
                                    Free shipping
                                </th>
                                <th scope="col">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {SHIPPING_ZONES.map((zone) => (
                                <tr
                                    className="transition-colors hover:bg-brand-background/70"
                                    key={zone.name}
                                >
                                    <th scope="row" className="font-semibold">
                                        {zone.name}
                                    </th>
                                    <td className="hidden min-w-48 text-sm text-brand-muted min-[768px]:table-cell">
                                        {zone.methods}
                                    </td>
                                    <td className="text-sm whitespace-nowrap">
                                        {zone.rate}
                                    </td>
                                    <td className="hidden text-sm whitespace-nowrap min-[768px]:table-cell">
                                        {zone.free}
                                    </td>
                                    <td>
                                        <StatusBadge status={zone.status} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <form
                className="min-w-0 border border-brand/10 bg-white text-brand"
                action="/admin/settings"
                method="post"
            >
                <PanelHeader
                    title="Production time"
                    subtitle="Added to the delivery estimate shown at checkout"
                    id="productionTimeTitle"
                />
                <div className="p-6">
                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-12 min-[768px]:col-span-6">
                            <label
                                htmlFor="productionDays"
                                className="mb-1.5 block text-sm font-medium text-brand"
                            >
                                Personalized products
                            </label>
                            <div className="flex">
                                <input
                                    type="number"
                                    className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                    id="productionDays"
                                    name="production_days"
                                    defaultValue="2"
                                    min="0"
                                    max="30"
                                />
                                <span className="inline-flex items-center border border-brand/15 bg-brand-light/30 px-3 py-2 text-sm text-brand-muted">
                                    business days
                                </span>
                            </div>
                        </div>
                        <div className="col-span-12 min-[768px]:col-span-6">
                            <label
                                htmlFor="cutoffTime"
                                className="mb-1.5 block text-sm font-medium text-brand"
                            >
                                Same-day production cut-off
                            </label>
                            <input
                                type="time"
                                className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                id="cutoffTime"
                                name="cutoff_time"
                                defaultValue="12:00"
                            />
                        </div>
                    </div>
                </div>
                <div className="border-t border-brand/10 bg-transparent px-4 py-3 py-4 text-right">
                    <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-5 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                        Save changes
                    </button>
                </div>
            </form>
        </section>
    );
}

function PaymentSettings() {
    return (
        <section
            id="paymentsSettings"
            role="tabpanel"
            aria-labelledby="paymentsSettingsTab"
            tabIndex="0"
        >
            <form
                className="min-w-0 border border-brand/10 bg-white text-brand"
                action="/admin/settings"
                method="post"
            >
                <PanelHeader
                    title="Payment methods"
                    subtitle="Methods offered at checkout"
                    id="paymentMethodsTitle"
                />

                <ul className="divide-y divide-y-0 divide-brand/10 overflow-hidden border border-0 border-brand/10">
                    {PAYMENT_PROVIDERS.map((provider, index) => (
                        <li
                            className="flex items-center gap-4 px-4 py-3 py-4"
                            key={provider.name}
                        >
                            <span
                                className={`inline-flex shrink-0 p-2 ${adminColorClasses(provider.color)}`}
                            >
                                <Icon name={provider.icon} size={18} />
                            </span>
                            <div className="min-w-0 grow">
                                <p className="mb-0 font-semibold">
                                    {provider.name}
                                </p>
                                <p className="mb-0 text-sm text-brand-muted">
                                    {provider.description}
                                </p>
                            </div>
                            <span className="hidden min-[576px]:inline">
                                <StatusBadge status={provider.status} />
                            </span>
                            <div className="mb-0 flex items-center gap-2">
                                <input
                                    className="h-4 w-4 accent-brand"
                                    type="checkbox"
                                    role="switch"
                                    id={`paymentProvider${index + 1}`}
                                    name="providers[]"
                                    value={provider.name.toLowerCase()}
                                    defaultChecked={provider.enabled}
                                />
                                <label
                                    className="sr-only text-sm text-brand"
                                    htmlFor={`paymentProvider${index + 1}`}
                                >
                                    Enable {provider.name}
                                </label>
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="border-t border-brand/10 bg-transparent px-4 py-3 py-4 text-right">
                    <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-5 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                        Save changes
                    </button>
                </div>
            </form>
        </section>
    );
}

function NotificationSettings() {
    return (
        <section
            id="notificationsSettings"
            role="tabpanel"
            aria-labelledby="notificationsSettingsTab"
            tabIndex="0"
        >
            <form
                className="min-w-0 border border-brand/10 bg-white text-brand"
                action="/admin/settings"
                method="post"
            >
                <PanelHeader
                    title="Admin notifications"
                    subtitle="Choose how you hear about store events"
                    id="notificationSettingsTitle"
                />

                <div className="overflow-x-auto">
                    <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                        <caption className="sr-only">
                            Notification channels per event
                        </caption>
                        <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                            <tr>
                                <th scope="col">Event</th>
                                <th scope="col" className="text-center">
                                    Email
                                </th>
                                <th scope="col" className="text-center">
                                    In-app
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {NOTIFICATION_EVENTS.map((event) => (
                                <tr
                                    className="transition-colors hover:bg-brand-background/70"
                                    key={event.key}
                                >
                                    <th scope="row" className="font-normal">
                                        {event.label}
                                    </th>
                                    <td className="text-center">
                                        <div className="mb-0 flex inline-block items-center gap-2">
                                            <input
                                                className="h-4 w-4 accent-brand"
                                                type="checkbox"
                                                role="switch"
                                                id={`${event.key}Email`}
                                                name={`email[${event.key}]`}
                                                defaultChecked={event.email}
                                            />
                                            <label
                                                className="sr-only text-sm text-brand"
                                                htmlFor={`${event.key}Email`}
                                            >
                                                Email for {event.label}
                                            </label>
                                        </div>
                                    </td>
                                    <td className="text-center">
                                        <div className="mb-0 flex inline-block items-center gap-2">
                                            <input
                                                className="h-4 w-4 accent-brand"
                                                type="checkbox"
                                                role="switch"
                                                id={`${event.key}App`}
                                                name={`app[${event.key}]`}
                                                defaultChecked={event.app}
                                            />
                                            <label
                                                className="sr-only text-sm text-brand"
                                                htmlFor={`${event.key}App`}
                                            >
                                                In-app alert for {event.label}
                                            </label>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="border-t border-brand/10 bg-transparent px-4 py-3 py-4 text-right">
                    <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-5 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                        Save changes
                    </button>
                </div>
            </form>
        </section>
    );
}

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
