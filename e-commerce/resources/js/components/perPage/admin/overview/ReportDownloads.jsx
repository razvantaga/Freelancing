import PanelHeader from "@/components/common/admin/PanelHeader";
import Icon from "@/components/UI/Icon";
import { REPORTS } from "@/lib/adminData";
import { adminColorClasses } from "@/lib/adminStyles";

export default function ReportDownloads() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="reportDownloadsTitle"
        >
            <PanelHeader
                title="Export reports"
                subtitle="Generated for the selected period"
                id="reportDownloadsTitle"
            />

            <div className="p-6">
                <ul className="mb-0 grid list-none gap-2 p-0">
                    {REPORTS.map((report) => (
                        <li
                            className="flex flex-wrap items-center gap-x-4 gap-y-2 border border-brand/10 p-2"
                            key={report.name}
                        >
                            <span
                                className={
                                    'inline-flex shrink-0 p-2 ' +
                                    adminColorClasses(report.color)
                                }
                            >
                                <Icon name={report.icon} size={16} />
                            </span>
                            <span className="min-w-0 grow">
                                <span className="block text-sm font-semibold">
                                    {report.name}
                                </span>
                                <span className="block truncate text-sm text-brand-muted">
                                    {report.description}
                                </span>
                            </span>
                            <button
                                type="button"
                                className="ms-auto inline-flex min-w-20 items-center justify-center gap-1 gap-2 border border-brand/15 px-3 py-1.5 text-xs font-medium tracking-[0.12em] whitespace-nowrap text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                aria-label={
                                    'Download ' +
                                    report.name +
                                    ' as ' +
                                    report.format
                                }
                            >
                                <Icon name="download" size={14} />{' '}
                                {report.format}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}