import Chart from '@/components/common/admin/Chart';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { SENTIMENT_CHART } from '@/lib/adminData.jsx';
import { buildOptions } from '@/utils/adminHelpers';

const SENTIMENT_OPTIONS = buildOptions(SENTIMENT_CHART);

export default function SentimentChart() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="sentimentChartTitle"
        >
            <PanelHeader
                title="Average rating trend"
                subtitle="Last 6 months"
                id="sentimentChartTitle"
            />

            <div className="p-6">
                <Chart
                    id="sentimentChart"
                    options={SENTIMENT_OPTIONS}
                    label="Line chart of the average review rating per month"
                />
            </div>
        </section>
    );
}
