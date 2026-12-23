import Chart from '@/components/common/admin/Chart';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { chartOptions } from '@/utils/adminHelpers';
import { useMemo } from 'react';

// growth holds the month labels and the customer counts per month.
export default function CustomerGrowth({ growth }) {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'bar',
                height: 320,
                colors: ['primary', 'warning'],
                format: 'number',
                series: [
                    { name: 'New', data: growth.new },
                    { name: 'Returning', data: growth.returning },
                ],
                categories: growth.months,
            }),
        [growth],
    );

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="customerGrowthTitle"
        >
            <PanelHeader
                title="New vs. returning customers"
                subtitle={'Customers who ordered each month, ' + growth.period}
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
