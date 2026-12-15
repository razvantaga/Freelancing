import Icon from '@/components/UI/Icon';
import PanelHeader from '@/components/common/admin/PanelHeader';
import StatusBadge from '@/components/common/admin/StatusBadge';
import { SHIPPING_ZONES } from '@/lib/adminData.jsx';

export default function ShippingSettings() {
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
