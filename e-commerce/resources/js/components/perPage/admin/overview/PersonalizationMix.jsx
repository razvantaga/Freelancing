import Chart from "@/components/common/admin/Chart";
import PanelHeader from "@/components/common/admin/PanelHeader";
import { PERSONALIZATION_MIX_CHART } from "@/lib/adminData";
import { chartOptions } from "@/utils/adminHelpers";
import { useMemo } from "react";

export default function PersonalizationMix() {
    const mixOptions = useMemo(
        () => chartOptions(PERSONALIZATION_MIX_CHART),
        [],
    );

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="personalizationMixTitle"
        >
            <PanelHeader
                title="Personalized orders this week"
                subtitle="Orders split by the type of customization"
                id="personalizationMixTitle"
            />

            <div className="p-6">
                <div className="mb-2 grid grid-cols-12 gap-4">
                    <div className="col-span-4">
                        <p className="mb-0 text-xs text-brand-muted">
                            Text only
                        </p>
                        <p className="mb-0 font-display text-xl">164</p>
                    </div>
                    <div className="col-span-4">
                        <p className="mb-0 text-xs text-brand-muted">
                            Image only
                        </p>
                        <p className="mb-0 font-display text-xl">121</p>
                    </div>
                    <div className="col-span-4">
                        <p className="mb-0 text-xs text-brand-muted">
                            Text + image
                        </p>
                        <p className="mb-0 font-display text-xl">97</p>
                    </div>
                </div>

                <Chart
                    id="personalizationMixChart"
                    options={mixOptions}
                    label="Stacked column chart of personalized orders per day"
                />
            </div>
        </section>
    );
}