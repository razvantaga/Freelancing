import Chart from "@/components/common/admin/Chart";
import PanelHeader from "@/components/common/admin/PanelHeader";
import Icon from "@/components/UI/Icon";
import { DEVICE_SPLIT_CHART, DEVICES } from "@/lib/adminData";
import { chartOptions } from "@/utils/adminHelpers";
import { useMemo } from "react";

export default function DeviceSplit() {
    const deviceOptions = useMemo(() => chartOptions(DEVICE_SPLIT_CHART), []);

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="deviceSplitTitle"
        >
            <PanelHeader
                title="Devices"
                subtitle="Sessions and conversion by device"
                id="deviceSplitTitle"
            />

            <div className="p-6">
                <Chart
                    id="deviceSplitChart"
                    options={deviceOptions}
                    label="Pie chart of sessions by device"
                />

                <ul className="mt-4 mb-0 grid list-none gap-2 p-0">
                    {DEVICES.map((device) => (
                        <li
                            className="flex items-center gap-4 border border-brand/10 p-2"
                            key={device.name}
                        >
                            <span
                                className={
                                    'bg- inline-flex shrink-0 p-2' +
                                    device.color +
                                    '-subtle text-' +
                                    device.color +
                                    '-emphasis'
                                }
                            >
                                <Icon name={device.icon} size={16} />
                            </span>
                            <span className="grow">
                                <span className="block text-sm font-semibold">
                                    {device.name}
                                </span>
                                <span className="block text-sm text-brand-muted">
                                    Conversion {device.conversion}
                                </span>
                            </span>
                            <span className="font-semibold">
                                {device.value}%
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}