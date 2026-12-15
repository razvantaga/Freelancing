import Chart from '@/components/common/admin/Chart';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { PERFORMANCE_CHART } from '@/lib/adminData.jsx';
import { barOptions } from '@/utils/adminHelpers';
import { useMemo } from 'react';

export default function ProductPerformance() {
    const chartOptions = useMemo(() => barOptions(PERFORMANCE_CHART), []);

    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="productPerformanceTitle"
        >
            <PanelHeader
                title="Performance"
                subtitle="Units sold, last 8 weeks"
                id="productPerformanceTitle"
            />

            <div className="p-6">
                <div className="mb-4 flex gap-10">
                    <div>
                        <p className="mb-1 text-xs font-medium tracking-[0.12em] text-brand-muted uppercase">
                            Units sold
                        </p>
                        <p className="mb-0 font-display text-2xl">1,284</p>
                    </div>
                    <div>
                        <p className="mb-1 text-xs font-medium tracking-[0.12em] text-brand-muted uppercase">
                            Revenue
                        </p>
                        <p className="mb-0 font-display text-2xl">$31,971</p>
                    </div>
                </div>

                <Chart
                    id="productPerformanceChart"
                    options={chartOptions}
                    label="Column chart of weekly units sold for this product"
                />
            </div>
        </section>
    );
}
