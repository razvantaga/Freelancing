import Chart from "@/components/common/admin/Chart";
import PanelHeader from "@/components/common/admin/PanelHeader";
import RangeSwitch from "@/components/common/admin/RangeSwitch";
import { SESSIONS_CHART, SESSIONS_RANGES } from "@/lib/adminData";
import { chartOptions, withRange } from "@/utils/adminHelpers";
import { useMemo, useState } from "react";

export default function SessionsChart() {
    const [range, setRange] = useState('7d');
    const sessionsOptions = useMemo(
        () => chartOptions(withRange(SESSIONS_CHART, range)),
        [range],
    );

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="sessionsChartTitle"
        >
            <PanelHeader
                title="Sessions vs. orders"
                subtitle="How traffic turns into orders"
                id="sessionsChartTitle"
            >
                <RangeSwitch
                    items={SESSIONS_RANGES}
                    active={range}
                    label="Sessions period"
                    onChange={setRange}
                />
            </PanelHeader>

            <div className="p-6">
                <Chart
                    id="sessionsChart"
                    options={sessionsOptions}
                    label="Combined chart of sessions and orders"
                />
            </div>
        </section>
    );
}