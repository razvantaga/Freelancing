import Chart from "@/components/common/admin/Chart";
import PanelHeader from "@/components/common/admin/PanelHeader";
import { CATEGORY_SHARE, SALES_CATEGORY_CHART } from "@/lib/adminData";
import { adminColorClasses } from "@/lib/adminStyles";
import { chartOptions } from "@/utils/adminHelpers";
import { useMemo } from "react";

export default function SalesByCategory() {
    const categoryOptions = useMemo(
        () => chartOptions(SALES_CATEGORY_CHART),
        [],
    );

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="salesCategoryTitle"
        >
            <PanelHeader
                title="Sales by category"
                subtitle="Share of revenue this month"
                id="salesCategoryTitle"
            />

            <div className="p-6">
                <Chart
                    id="salesCategoryChart"
                    options={categoryOptions}
                    label="Donut chart of revenue share by category"
                />

                <ul className="mt-4 mb-0 grid list-none gap-2 p-0">
                    {CATEGORY_SHARE.map((item) => (
                        <li
                            className="flex items-center gap-2 text-sm"
                            key={item.name}
                        >
                            <span
                                className={
                                    'inline-block shrink-0 rounded-full p-1 ' +
                                    adminColorClasses(item.color, 'solid')
                                }
                                aria-hidden="true"
                            />
                            <span className="grow">{item.name}</span>
                            <span className="text-brand-muted">
                                {item.amount}
                            </span>
                            <span className="text-right font-medium">
                                {item.value}%
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}