import Chart from '@/components/common/admin/Chart';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { CHANNEL_ROI_CHART } from '@/lib/adminData.jsx';
import { buildOptions } from '@/utils/adminHelpers';

const CHANNEL_ROI_OPTIONS = buildOptions(CHANNEL_ROI_CHART);

export default function ChannelRoi() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="channelRoiTitle"
        >
            <PanelHeader
                title="Channel mix"
                subtitle="Score per channel (0–100)"
                id="channelRoiTitle"
            />

            <div className="p-6">
                <Chart
                    id="channelRoiChart"
                    options={CHANNEL_ROI_OPTIONS}
                    label="Radar chart comparing reach and conversion per marketing channel"
                />
            </div>
        </section>
    );
}
