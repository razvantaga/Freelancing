import ImagePlaceholder from "@/components/common/admin/ImagePlaceholder";
import PanelHeader from "@/components/common/admin/PanelHeader";
import StatusBadge from "@/components/common/admin/StatusBadge";
import Icon from "@/components/UI/Icon";
import { DESIGNS } from "@/lib/adminData";

export default function OrderPersonalization() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="orderDesignsTitle"
        >
            <PanelHeader
                title="Customer designs"
                subtitle="Check every design before it goes to production"
                id="orderDesignsTitle"
            />

            <div className="p-6">
                <div className="grid grid-cols-12 gap-4">
                    {DESIGNS.map((design) => (
                        <div
                            className="col-span-12 min-[768px]:col-span-6 min-[1600px]:col-span-4"
                            key={design.product}
                        >
                            <article className="flex h-full flex-col overflow-hidden border border-brand/10">
                                <ImagePlaceholder
                                    label={design.product + ' design preview'}
                                    ratio="4x3"
                                    className=""
                                />
                                <div className="flex grow flex-col p-4">
                                    <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                                        <h3 className="mb-0 text-sm font-semibold">
                                            {design.product}
                                        </h3>
                                        <StatusBadge status={design.status} />
                                    </div>
                                    <dl className="mb-4 grid grid-cols-12 gap-0 text-sm">
                                        {design.text && (
                                            <>
                                                <dt className="col-span-4 pr-3 font-semibold text-brand-muted">
                                                    Text
                                                </dt>
                                                <dd className="col-span-8 mb-1">
                                                    “{design.text}”
                                                </dd>
                                                <dt className="col-span-4 pr-3 font-semibold text-brand-muted">
                                                    Font
                                                </dt>
                                                <dd className="col-span-8 mb-1">
                                                    {design.font}
                                                </dd>
                                            </>
                                        )}
                                        {design.image && (
                                            <>
                                                <dt className="col-span-4 pr-3 font-semibold text-brand-muted">
                                                    Image
                                                </dt>
                                                <dd className="col-span-8 mb-1 break-all">
                                                    {design.image}
                                                </dd>
                                            </>
                                        )}
                                        <dt className="col-span-4 pr-3 font-semibold text-brand-muted">
                                            Position
                                        </dt>
                                        <dd className="col-span-8 mb-0">
                                            {design.position}
                                        </dd>
                                    </dl>
                                    <div className="mt-auto flex gap-2">
                                        <button
                                            type="button"
                                            className="inline-flex grow items-center justify-center gap-1 gap-2 border bg-success px-3 py-1.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-success/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                        >
                                            <Icon name="check" size={14} />{' '}
                                            Approve
                                        </button>
                                        <button
                                            type="button"
                                            className="inline-flex items-center justify-center gap-2 border border-brand/15 px-3 py-1.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                            aria-label={
                                                'Download ' +
                                                design.product +
                                                ' print file'
                                            }
                                        >
                                            <Icon name="download" size={14} />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}