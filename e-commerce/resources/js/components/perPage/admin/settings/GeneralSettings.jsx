import Icon from '@/components/UI/Icon';
import PanelHeader from '@/components/common/admin/PanelHeader';

export default function GeneralSettings() {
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
