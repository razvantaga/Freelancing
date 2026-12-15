import Icon from '@/components/UI/Icon';
import Avatar from '@/components/common/admin/Avatar';
import ImagePlaceholder from '@/components/common/admin/ImagePlaceholder';
import StatusBadge from '@/components/common/admin/StatusBadge';
import { QUEUE } from '@/lib/adminData.jsx';
import { useEffect, useRef, useState } from 'react';

export default function ApprovalQueue() {
    const [selected, setSelected] = useState([]);
    const selectAllRef = useRef(null);
    const total = QUEUE.length;

    useEffect(() => {
        selectAllRef.current.indeterminate =
            selected.length > 0 && selected.length < total;
    }, [selected, total]);

    function handleSelectAll(event) {
        setSelected(
            event.target.checked ? QUEUE.map((design) => design.order) : [],
        );
    }

    function handleSelectItem(order, checked) {
        setSelected((current) =>
            checked
                ? [...current, order]
                : current.filter((item) => item !== order),
        );
    }

    return (
        <section aria-labelledby="approvalQueueTitle">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="mb-0 flex items-center gap-3">
                    <input
                        className="h-4 w-4 accent-brand"
                        type="checkbox"
                        id="selectAllDesigns"
                        ref={selectAllRef}
                        checked={total > 0 && selected.length === total}
                        onChange={handleSelectAll}
                    />
                    <label className="text-brand" htmlFor="selectAllDesigns">
                        <span
                            className="mb-0 font-display text-xl"
                            id="approvalQueueTitle"
                        >
                            Approval queue
                        </span>{' '}
                        <span className="text-sm text-brand-muted">
                            (select all)
                        </span>
                    </label>
                </div>
                <p
                    className="mb-0 text-sm text-brand-muted"
                    hidden={selected.length === 0}
                >
                    <span>{selected.length}</span> selected
                </p>
            </div>

            <div className="grid grid-cols-12 gap-6">
                {QUEUE.map((design) => (
                    <div
                        className="col-span-12 min-[768px]:col-span-6 min-[1400px]:col-span-4"
                        key={design.order}
                    >
                        <article className="h-full min-w-0 border border-brand/10 bg-white text-brand transition-colors hover:border-brand/30">
                            <div className="relative">
                                <ImagePlaceholder
                                    label={design.product + ' design preview'}
                                    ratio="4x3"
                                    className=""
                                    labelClassName="h-full px-12 py-2"
                                />
                                <input
                                    className="absolute top-0 left-0 m-3 h-4 w-4 accent-brand outline-4 outline-white"
                                    type="checkbox"
                                    checked={selected.includes(design.order)}
                                    onChange={(event) =>
                                        handleSelectItem(
                                            design.order,
                                            event.target.checked,
                                        )
                                    }
                                    aria-label={
                                        'Select design for order ' +
                                        design.order
                                    }
                                />
                                <span className="absolute top-0 right-0 m-3 bg-white">
                                    <StatusBadge status={design.status} />
                                </span>
                            </div>
                            <div className="@container flex flex-col p-4">
                                <div className="mb-1 flex items-start justify-between gap-2">
                                    <h3 className="mb-0 text-sm font-semibold">
                                        {design.product}
                                    </h3>
                                    <a
                                        href="/admin/order-detail"
                                        className="text-sm whitespace-nowrap no-underline"
                                    >
                                        #{design.order}
                                    </a>
                                </div>
                                <p className="mb-2 text-sm text-brand-muted">
                                    {design.type} · {design.detail}
                                </p>

                                {design.warning && (
                                    <p className="mb-2 inline-flex items-center gap-1 bg-warning/10 px-2 py-1 text-sm text-warning">
                                        <Icon name="alert-triangle" size={14} />{' '}
                                        {design.warning}
                                    </p>
                                )}

                                <div className="mb-4 flex items-center gap-2 text-sm text-brand-muted">
                                    <Avatar
                                        name={design.customer}
                                        color={design.color}
                                        size="sm"
                                    />
                                    <span className="grow">
                                        {design.customer}
                                    </span>
                                    <span>{design.submitted}</span>
                                </div>

                                <div className="mt-auto grid grid-cols-1 gap-2 @[26rem]:grid-cols-2">
                                    <button
                                        type="button"
                                        className="inline-flex items-center justify-center gap-1 gap-2 border border-success bg-success px-3 py-2 text-xs font-medium tracking-[0.12em] whitespace-nowrap text-white uppercase transition-colors hover:bg-success/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                    >
                                        <Icon name="check" size={14} /> Approve
                                    </button>
                                    <button
                                        type="button"
                                        className="inline-flex items-center justify-center gap-1 gap-2 border border-brand/15 px-3 py-2 text-xs font-medium tracking-[0.12em] whitespace-nowrap text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                    >
                                        <Icon name="edit" size={14} /> Request
                                        changes
                                    </button>
                                </div>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </section>
    );
}
