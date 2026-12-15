import Chart from "@/components/common/admin/Chart";
import PanelHeader from "@/components/common/admin/PanelHeader";
import Icon from "@/components/UI/Icon";
import { SOURCES, TRAFFIC_SOURCES_CHART } from "@/lib/adminData";
import { chartOptions } from "@/utils/adminHelpers";
import { useMemo } from "react";

export default function TrafficSources() {
    const sourcesOptions = useMemo(
        () => chartOptions(TRAFFIC_SOURCES_CHART),
        [],
    );

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="trafficSourcesTitle"
        >
            <PanelHeader
                title="Traffic sources"
                subtitle="Share of sessions by channel"
                id="trafficSourcesTitle"
            />

            <div className="p-6">
                <Chart
                    id="trafficSourcesChart"
                    options={sourcesOptions}
                    label="Radial chart of traffic share by channel"
                />

                <ul className="mt-4 mb-0 grid list-none gap-2 p-0">
                    {SOURCES.map((source) => (
                        <li
                            className="flex items-center gap-2 text-sm"
                            key={source.name}
                        >
                            <span
                                className={
                                    'bg- inline-flex shrink-0 p-1' +
                                    source.color +
                                    '-subtle text-' +
                                    source.color +
                                    '-emphasis'
                                }
                            >
                                <Icon name={source.icon} size={12} />
                            </span>
                            <span className="grow">{source.name}</span>
                            <span className="text-brand-muted">
                                {source.sessions}
                            </span>
                            <span className="text-right font-semibold">
                                {source.value}%
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
} 