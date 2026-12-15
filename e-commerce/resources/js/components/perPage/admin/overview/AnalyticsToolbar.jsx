import PageHeading from "@/components/common/admin/PageHeading";
import Icon from "@/components/UI/Icon";
import { ANALYTICS_CRUMBS } from "@/lib/adminData";

export default function AnalyticsToolbar() {
    return (
        <PageHeading
            title="Analytics"
            subtitle="Traffic, conversion and buying behaviour for your store"
            subtitleClassName="mb-0 text-brand-muted"
            crumbs={ANALYTICS_CRUMBS}
        >
            <label htmlFor="analyticsPeriod" className="sr-only">
                Reporting period
            </label>
            <div className="relative">
                <select
                    className="appearance-none border border-brand/15 bg-white py-2.5 pr-10 pl-4 text-sm text-brand transition-colors outline-none focus:border-brand"
                    id="analyticsPeriod"
                    name="period"
                    defaultValue="30d"
                >
                    <option value="7d">Last 7 days</option>
                    <option value="30d">Last 30 days</option>
                    <option value="90d">Last 90 days</option>
                    <option value="12m">Last 12 months</option>
                </select>
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                    <Icon name="chevron-down" size={16} />
                </span>
            </div>
            <a
                href="/admin/reports"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="download" size={16} /> Export
            </a>
        </PageHeading>
    );
}