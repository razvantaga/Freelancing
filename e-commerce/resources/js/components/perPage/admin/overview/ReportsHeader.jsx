import PageHeading from "@/components/common/admin/PageHeading";
import Icon from "@/components/UI/Icon";
import { REPORTS_CRUMBS } from "@/lib/adminData";

export default function ReportsHeader() {
    return (
        <PageHeading
            title="Reports"
            subtitle="Financial results for the fiscal year 2026"
            crumbs={REPORTS_CRUMBS}
        >
            <label htmlFor="reportYear" className="sr-only">
                Fiscal year
            </label>
            <div className="relative">
                <select
                    className="appearance-none border border-brand/15 bg-white py-2.5 pr-10 pl-4 text-sm text-brand transition-colors outline-none focus:border-brand"
                    id="reportYear"
                    name="year"
                    defaultValue="2026"
                >
                    <option value="2026">FY 2026</option>
                    <option value="2025">FY 2025</option>
                </select>
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                    <Icon name="chevron-down" size={16} />
                </span>
            </div>
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="download" size={16} /> Export PDF
            </button>
        </PageHeading>
    );
}