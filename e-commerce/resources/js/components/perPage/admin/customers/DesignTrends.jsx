import Chart from '@/components/common/admin/Chart';
import PanelHeader from '@/components/common/admin/PanelHeader';
import ProgressBar from '@/components/common/admin/ProgressBar';
import { PERSONALIZATION_FONTS as FONTS } from '@/lib/adminData.jsx';
import { chartOptions } from '@/utils/adminHelpers';
import { useMemo } from 'react';

export default function DesignTrends() {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'polarArea',
                height: 220,
                colors: ['dark', 'primary', 'accent', 'warning', 'success'],
                format: 'percent',
                legend: false,
                series: [31, 24, 19, 15, 11],
                labels: ['Ink', 'Violet', 'Coral', 'Yellow', 'Mint'],
            }),
        [],
    );

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="designTrendsTitle"
        >
            <PanelHeader
                title="Design trends"
                subtitle="What customers choose most"
                id="designTrendsTitle"
            />

            <div className="p-6">
                <Chart
                    id="designColorsChart"
                    options={options}
                    label="Polar area chart of the most used text colors"
                />

                <h3 className="mt-4 mb-3 text-sm font-semibold">
                    Popular fonts
                </h3>
                <ul className="mb-0 grid list-none gap-4 p-0">
                    {FONTS.map((font) => (
                        <li key={font.name}>
                            <div className="mb-1 flex justify-between text-sm">
                                <span>{font.name}</span>
                                <span className="font-semibold">
                                    {font.share}%
                                </span>
                            </div>
                            <ProgressBar
                                value={font.share}
                                color={font.color}
                                label={font.name + ' usage'}
                                className="h-1.5! [&>div]:opacity-70"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
