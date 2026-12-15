import Chart from "@/components/common/admin/Chart";
import PanelHeader from "@/components/common/admin/PanelHeader";
import { PROFIT_CHART } from "@/lib/adminData";
import { chartOptions } from "@/utils/adminHelpers";
import { useMemo } from "react";

export default function ProfitChart() {
    const profitOptions = useMemo(() => chartOptions(PROFIT_CHART), []);

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="profitChartTitle"
        >
            <PanelHeader
                title="Revenue, expenses & profit"
                subtitle="Monthly results, FY 2026"
                id="profitChartTitle"
            />

            <div className="p-6">
                <Chart
                    id="profitChart"
                    options={profitOptions}
                    label="Combined chart of monthly revenue, expenses and profit"
                />
            </div>
        </section>
    );
}