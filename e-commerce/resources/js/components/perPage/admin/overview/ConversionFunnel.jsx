import Chart from "@/components/common/admin/Chart";
import PanelHeader from "@/components/common/admin/PanelHeader";
import { CONVERSION_FUNNEL_CHART } from "@/lib/adminData";
import { chartOptions } from "@/utils/adminHelpers";
import { useMemo } from "react";

export default function ConversionFunnel() {
    const funnelOptions = useMemo(
        () => chartOptions(CONVERSION_FUNNEL_CHART),
        [],
    );

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="conversionFunnelTitle"
        >
            <PanelHeader
                title="Conversion funnel"
                subtitle="From visit to completed order"
                id="conversionFunnelTitle"
            />

            <div className="p-6">
                <Chart
                    id="conversionFunnelChart"
                    options={funnelOptions}
                    label="Funnel chart from visit to purchase"
                />

                <p className="mt-2 mb-0 text-sm text-brand-muted">
                    Overall conversion:{' '}
                    <span className="font-semibold text-brand">5.0%</span> ·
                    Designer to cart:{' '}
                    <span className="font-semibold text-brand">47%</span>
                </p>
            </div>
        </section>
    );
}