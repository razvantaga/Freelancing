import Chart from "@/components/common/admin/Chart";
import PanelHeader from "@/components/common/admin/PanelHeader";
import { ORDERS_HEATMAP_CHART } from "@/lib/adminData";
import { chartOptions } from "@/utils/adminHelpers";
import { useMemo } from "react";

export default function OrdersHeatmap() {
    const heatmapOptions = useMemo(
        () => chartOptions(ORDERS_HEATMAP_CHART),
        [],
    );

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="ordersHeatmapTitle"
        >
            <PanelHeader
                title="Peak ordering hours"
                subtitle="Average orders by weekday and hour"
                id="ordersHeatmapTitle"
            />

            <div className="p-6">
                <Chart
                    id="ordersHeatmapChart"
                    options={heatmapOptions}
                    label="Heatmap of orders by weekday and hour"
                />
            </div>
        </section>
    );
}