import Icon from '@/components/UI/Icon';
import { KPIS } from '@/lib/adminData.jsx';
import { adminColorClasses } from '@/lib/adminStyles';

export default function CustomerKpis() {
    return (
        <section aria-label="Customer indicators">
            <div className="grid grid-cols-12 gap-4">
                {KPIS.map((kpi) => (
                    <div
                        className="col-span-6 col-span-12 min-[992px]:col-span-3"
                        key={kpi.label}
                    >
                        <div className="h-full min-w-0 border border-brand/10 bg-white text-brand">
                            <div className="p-6">
                                <span
                                    className={
                                        'mb-4 inline-flex shrink-0 p-2 ' +
                                        adminColorClasses(kpi.color)
                                    }
                                >
                                    <Icon name={kpi.icon} size={18} />
                                </span>
                                <p className="mb-2 text-xs font-medium tracking-[0.12em] text-brand-muted uppercase">
                                    {kpi.label}
                                </p>
                                <p className="mb-0 font-display text-2xl">
                                    {kpi.prefix}
                                    {kpi.display}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
