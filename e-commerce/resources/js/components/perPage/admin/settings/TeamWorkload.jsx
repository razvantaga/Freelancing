import Chart from '@/components/common/admin/Chart';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { TEAM_WORKLOAD_CHART } from '@/lib/adminData.jsx';
import { buildOptions } from '@/utils/adminHelpers';

const TEAM_WORKLOAD_OPTIONS = buildOptions(TEAM_WORKLOAD_CHART);

export default function TeamWorkload() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="teamWorkloadTitle"
        >
            <PanelHeader
                title="Workload"
                subtitle="Tasks completed this week"
                id="teamWorkloadTitle"
            />

            <div className="p-6">
                <Chart
                    id="teamWorkloadChart"
                    options={TEAM_WORKLOAD_OPTIONS}
                    label="Bar chart of tasks completed per team member"
                />
            </div>
        </section>
    );
}
