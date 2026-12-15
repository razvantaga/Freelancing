import PanelHeader from '@/components/common/admin/PanelHeader';
import ProgressBar from '@/components/common/admin/ProgressBar';
import { ALERTS } from '@/lib/adminData.jsx';

export default function StockAlerts() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="stockAlertsTitle"
        >
            <PanelHeader
                title="Restock alerts"
                subtitle="Items below their minimum level"
                id="stockAlertsTitle"
            />

            <div className="p-6">
                <ul className="mb-0 grid list-none gap-4 p-0">
                    {ALERTS.map((item) => (
                        <li
                            className="border border-brand/10 p-4"
                            key={item.sku}
                        >
                            <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                                <div className="min-w-0 flex-1 basis-44">
                                    <p className="mb-0 text-sm font-semibold">
                                        {item.name}
                                    </p>
                                    <p className="mb-0 text-sm text-brand-muted">
                                        {item.sku} ·{' '}
                                        <span className="whitespace-nowrap">
                                            {item.stock} of min. {item.min}
                                        </span>
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    className="inline-flex items-center justify-center gap-2 border border-brand/15 px-3 py-1.5 text-xs font-medium tracking-[0.12em] whitespace-nowrap text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                >
                                    Restock
                                </button>
                            </div>
                            <ProgressBar
                                value={item.level}
                                color={item.color}
                                label={item.name + ' stock level'}
                                className="h-1.5! [&>div]:opacity-70"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
