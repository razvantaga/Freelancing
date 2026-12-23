import Chart from '@/components/common/admin/Chart';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { SEGMENTS } from '@/lib/adminData.jsx';
import { chartOptions } from '@/utils/adminHelpers';
import { useMemo } from 'react';
import { adminColorClasses } from '@/lib/adminStyles';

// segments maps each segment name to its share of customers, in percent.
export default function CustomerSegments({ segments, total }) {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'donut',
                height: 240,
                colors: SEGMENTS.map((segment) => segment.color),
                format: 'percent',
                legend: false,
                series: SEGMENTS.map((segment) => segments[segment.name]),
                labels: SEGMENTS.map((segment) => segment.name),
                total: { label: 'Customers', value: String(total) },
            }),
        [segments, total],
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
                                {segments[segment.name]}%
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
