import Chart from '@/components/common/admin/Chart';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { MONTHS } from '@/lib/adminData.jsx';
import { chartOptions } from '@/utils/adminHelpers';
import { useMemo } from 'react';

export default function SpendingChart() {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'area',
                height: 260,
                colors: ['accent'],
                format: 'currency',
                series: [
                    {
                        name: 'Spent',
                        data: [62, 0, 48, 95, 0, 71, 124, 39, 88, 0, 156, 87],
                    },
                ],
                categories: MONTHS,
            }),
        [],
    );

    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="spendingChartTitle"
        >
            <PanelHeader
                title="Spending history"
                subtitle="Amount spent per month, last 12 months"
                id="spendingChartTitle"
            />

            <div className="p-6">
                <Chart
                    id="spendingChart"
                    options={options}
                    label="Area chart of monthly spending for this customer"
                />
            </div>
        </section>
    );
}
