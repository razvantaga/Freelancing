import Chart from "@/components/common/admin/Chart";
import PanelHeader from "@/components/common/admin/PanelHeader";
import RangeSwitch from "@/components/common/admin/RangeSwitch";
import { REVENUE_CHART, REVENUE_RANGES } from "@/lib/adminData";
import { chartOptions, withRange } from "@/utils/adminHelpers";
import { useMemo, useState } from "react";

export default function RevenueChart() {
    const [range, setRange] = useState('12m');
    const revenueOptions = useMemo(
        () => chartOptions(withRange(REVENUE_CHART, range)),
        [range],
    );

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="revenueChartTitle"
        >
            <PanelHeader
                title="Revenue overview"
                subtitle="Revenue compared with the previous period"
                id="revenueChartTitle"
            >
                <RangeSwitch
                    items={REVENUE_RANGES}
                    active={range}
                    label="Revenue period"
                    onChange={setRange}
                />
            </PanelHeader>

            <div className="p-6">
                <dl className="mb-2 grid grid-cols-12 gap-4">
                    <div className="col-span-6 col-span-12 min-[768px]:col-span-3">
                        <dt className="text-xs font-normal text-brand-muted">
                            This period
                        </dt>
                        <dd className="mb-0 font-display text-xl">$468.9k</dd>
                    </div>
                    <div className="col-span-6 col-span-12 min-[768px]:col-span-3">
                        <dt className="text-xs font-normal text-brand-muted">
                            Previous period
                        </dt>
                        <dd className="mb-0 font-display text-xl">$380.6k</dd>
                    </div>
                    <div className="col-span-6 col-span-12 min-[768px]:col-span-3">
                        <dt className="text-xs font-normal text-brand-muted">
                            Avg. order value
                        </dt>
                        <dd className="mb-0 font-display text-xl">$26.14</dd>
                    </div>
                    <div className="col-span-6 col-span-12 min-[768px]:col-span-3">
                        <dt className="text-xs font-normal text-brand-muted">
                            Growth
                        </dt>
                        <dd className="mb-0 font-display text-xl text-success">
                            +23.2%
                        </dd>
                    </div>
                </dl>

                <Chart
                    id="revenueChart"
                    options={revenueOptions}
                    label="Area chart of revenue for the current and previous period"
                />
            </div>
        </section>
    );
}