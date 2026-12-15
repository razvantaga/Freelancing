import Chart from '@/components/common/admin/Chart';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { chartOptions } from '@/utils/adminHelpers';
import { useMemo } from 'react';

export default function StockMovement() {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'bar',
                height: 320,
                colors: ['success', 'accent'],
                format: 'number',
                absolute: true,
                series: [
                    {
                        name: 'Received',
                        data: [420, 0, 380, 120, 0, 460, 90, 300],
                    },
                    {
                        name: 'Used',
                        data: [-312, -298, -341, -326, -357, -372, -389, -402],
                    },
                ],
                categories: [
                    'W40',
                    'W41',
                    'W42',
                    'W43',
                    'W44',
                    'W45',
                    'W46',
                    'W47',
                ],
                stacked: true,
            }),
        [],
    );

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="stockMovementTitle"
        >
            <PanelHeader
                title="Stock movement"
                subtitle="Units received vs. units used, last 8 weeks"
                id="stockMovementTitle"
            />

            <div className="p-6">
                <Chart
                    id="stockMovementChart"
                    options={options}
                    label="Diverging column chart of stock received and used per week"
                />
            </div>
        </section>
    );
}
