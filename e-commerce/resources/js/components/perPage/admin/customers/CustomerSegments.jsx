import Chart from '@/components/common/admin/Chart';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { SEGMENTS } from '@/lib/adminData.jsx';
import { chartOptions } from '@/utils/adminHelpers';
import { useMemo } from 'react';
import { adminColorClasses } from '@/lib/adminStyles';

export default function CustomerSegments() {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'donut',
                height: 240,
                colors: ['primary', 'info', 'accent', 'secondary'],
                format: 'percent',
                legend: false,
                series: [8, 34, 46, 12],
                labels: ['VIP', 'Returning', 'New', 'Inactive'],
                total: { label: 'Customers', value: '12.5k' },
            }),
        [],
    );

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="customerSegmentsTitle"
        >
            <PanelHeader
                title="Segments"
                subtitle="Customers by purchase frequency"
                id="customerSegmentsTitle"
            />

            <div className="p-6">
                <Chart
                    id="customerSegmentsChart"
                    options={options}
                    label="Donut chart of customer segments"
                />

                <ul className="mt-4 mb-0 grid list-none gap-2 p-0">
                    {SEGMENTS.map((segment) => (
                        <li
                            className="flex items-center gap-2 text-sm"
                            key={segment.name}
                        >
                            <span
                                className={
                                    'inline-block shrink-0 rounded-full p-1 ' +
                                    adminColorClasses(segment.color, 'solid')
                                }
                                aria-hidden="true"
                            />
                            <span className="grow">
                                {segment.name}{' '}
                                <span className="text-brand-muted">
                                    · {segment.description}
                                </span>
                            </span>
                            <span className="font-semibold">
                                {segment.value}%
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
