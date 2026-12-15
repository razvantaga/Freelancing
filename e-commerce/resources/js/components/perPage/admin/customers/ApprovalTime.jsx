import Chart from '@/components/common/admin/Chart';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { WEEK_DAYS } from '@/lib/adminData.jsx';
import { chartOptions } from '@/utils/adminHelpers';
import { useMemo } from 'react';

export default function ApprovalTime() {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'line',
                height: 320,
                colors: ['success', 'accent', 'primary'],
                format: 'number',
                dualAxis: true,
                series: [
                    {
                        name: 'Approved',
                        type: 'column',
                        data: [38, 42, 40, 47, 51, 33, 29],
                    },
                    {
                        name: 'Changes requested',
                        type: 'column',
                        data: [3, 2, 4, 2, 3, 1, 2],
                    },
                    {
                        name: 'Review time (min)',
                        type: 'line',
                        data: [24, 22, 21, 19, 18, 17, 18],
                    },
                ],
                categories: WEEK_DAYS,
            }),
        [],
    );

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="approvalTimeTitle"
        >
            <PanelHeader
                title="Reviews this week"
                subtitle="Approved vs. changes requested, with average review time"
                id="approvalTimeTitle"
            />

            <div className="p-6">
                <Chart
                    id="approvalTimeChart"
                    options={options}
                    label="Combined chart of design reviews and review time per day"
                />
            </div>
        </section>
    );
}
