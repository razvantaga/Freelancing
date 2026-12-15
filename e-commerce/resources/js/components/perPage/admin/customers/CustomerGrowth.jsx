import Chart from '@/components/common/admin/Chart';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { MONTHS } from '@/lib/adminData.jsx';
import { chartOptions } from '@/utils/adminHelpers';
import { useMemo } from 'react';

export default function CustomerGrowth() {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'bar',
                height: 320,
                colors: ['primary', 'warning'],
                format: 'number',
                series: [
                    {
                        name: 'New',
                        data: [
                            310, 342, 298, 365, 388, 372, 401, 395, 428, 447,
                            481, 412,
                        ],
                    },
                    {
                        name: 'Returning',
                        data: [
                            212, 228, 219, 246, 262, 271, 289, 284, 307, 326,
                            352, 341,
                        ],
                    },
                ],
                categories: MONTHS,
            }),
        [],
    );

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="customerGrowthTitle"
        >
            <PanelHeader
                title="New vs. returning customers"
                subtitle="Customers who ordered each month"
                id="customerGrowthTitle"
            />

            <div className="p-6">
                <Chart
                    id="customerGrowthChart"
                    options={options}
                    label="Grouped column chart of new and returning customers per month"
                />
            </div>
        </section>
    );
}
