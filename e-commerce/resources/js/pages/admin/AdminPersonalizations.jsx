import Icon from '@/components/UI/Icon';
import Avatar from '@/components/common/admin/Avatar';
import Chart from '@/components/common/admin/Chart';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import PanelHeader from '@/components/common/admin/PanelHeader';
import ProgressBar from '@/components/common/admin/ProgressBar';
import Sidebar from '@/components/common/admin/Sidebar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Topbar from '@/components/common/admin/Topbar';






























import {
    PERSONALIZATION_FONTS as FONTS,
    QUEUE,
    PERSONALIZATION_STAT_CARDS as STAT_CARDS,
    TREND_TEXT,
    WEEK_DAYS,
} from '@/lib/adminData.jsx';
import { chartOptions } from '@/utils/adminHelpers';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
    adminAspectClass,
} from '../../lib/adminStyles';









// Image placeholder until real product imagery is added
function ImagePlaceholder({ label, ratio = '1x1', className = '' }) {
    return (
        <div
            className={
                adminAspectClass(ratio) +
                ' overflow-hidden bg-brand-light/60' +
                className
            }
        >
            <div
                className="flex h-full items-center justify-center px-12 py-2 text-center text-sm text-brand-muted/70"
                role="img"
                aria-label={label}
            >
                {label}
            </div>
        </div>
    );
}









function StatCard({ card }) {
    const tone = card.tone || (card.trend === 'up' ? 'success' : 'danger');
    const sparkOptions = useMemo(
        () =>
            card.sparkline
                ? chartOptions({
                      type: 'area',
                      sparkline: true,
                      height: 44,
                      colors: [card.color],
                      format: card.format || 'number',
                      series: [{ name: card.label, data: card.sparkline }],
                  })
                : null,
        [card],
    );

    return (
        <article className="h-full border border-brand/10 bg-white text-brand">
            <div className="flex h-full flex-col p-6">
                <div className="mb-3 flex items-center justify-between gap-4">
                    <h2 className="mb-0 text-sm text-brand-muted">
                        {card.label}
                    </h2>
                    <span className="shrink-0 text-brand-muted">
                        <Icon name={card.icon} size={18} />
                    </span>
                </div>
                <p className="mb-4 font-display text-3xl tabular-nums">
                    {card.prefix}
                    {card.display}
                    {card.suffix}
                </p>

                <div className="mt-auto flex items-end justify-between gap-2">
                    <p className="mb-0 text-xs text-brand-muted">
                        <span
                            className={
                                'inline-flex items-center gap-1 font-medium ' +
                                (TREND_TEXT[tone] || 'text-brand')
                            }
                        >
                            <Icon
                                name={
                                    card.trend === 'up'
                                        ? 'arrow-up-right'
                                        : 'arrow-down-right'
                                }
                                size={14}
                            />{' '}
                            {card.change}
                        </span>{' '}
                        {card.caption || 'vs last month'}
                    </p>
                    {sparkOptions && (
                        <div className="dash-sparkline shrink-0 overflow-hidden">
                            <Chart
                                id={card.id + 'Spark'}
                                options={sparkOptions}
                                label={card.label + ' trend'}
                                className="h-full min-h-0"
                            />
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}







function PersonalizationsHeader() {
    return (
        <PageHeading
            title="Design approvals"
            subtitle="Review customer designs before they are sent to production"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Design approvals' },
            ]}
        >
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="download" size={16} /> Download print files
            </button>
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-success bg-success px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-success/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="check" size={16} /> Approve selected
            </button>
        </PageHeading>
    );
}

function DesignStats() {
    return (
        <section className="mb-6" aria-label="Design review indicators">
            <div className="grid grid-cols-12 gap-6">
                {STAT_CARDS.map((card) => (
                    <div
                        className="col-span-12 min-[576px]:col-span-6 min-[1400px]:col-span-3"
                        key={card.id}
                    >
                        <StatCard card={card} />
                    </div>
                ))}
            </div>
        </section>
    );
}

function ApprovalTime() {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'line',
                height: 320,
                colors: ['success', 'accent', 'primary'],
                format: 'number',
                dualAxis: true,
                series: [
                    {
                        name: 'Approved',
                        type: 'column',
                        data: [38, 42, 40, 47, 51, 33, 29],
                    },
                    {
                        name: 'Changes requested',
                        type: 'column',
                        data: [3, 2, 4, 2, 3, 1, 2],
                    },
                    {
                        name: 'Review time (min)',
                        type: 'line',
                        data: [24, 22, 21, 19, 18, 17, 18],
                    },
                ],
                categories: WEEK_DAYS,
            }),
        [],
    );

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="approvalTimeTitle"
        >
            <PanelHeader
                title="Reviews this week"
                subtitle="Approved vs. changes requested, with average review time"
                id="approvalTimeTitle"
            />

            <div className="p-6">
                <Chart
                    id="approvalTimeChart"
                    options={options}
                    label="Combined chart of design reviews and review time per day"
                />
            </div>
        </section>
    );
}

function DesignTrends() {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'polarArea',
                height: 220,
                colors: ['dark', 'primary', 'accent', 'warning', 'success'],
                format: 'percent',
                legend: false,
                series: [31, 24, 19, 15, 11],
                labels: ['Ink', 'Violet', 'Coral', 'Yellow', 'Mint'],
            }),
        [],
    );

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="designTrendsTitle"
        >
            <PanelHeader
                title="Design trends"
                subtitle="What customers choose most"
                id="designTrendsTitle"
            />

            <div className="p-6">
                <Chart
                    id="designColorsChart"
                    options={options}
                    label="Polar area chart of the most used text colors"
                />

                <h3 className="mt-4 mb-3 text-sm font-semibold">
                    Popular fonts
                </h3>
                <ul className="mb-0 grid list-none gap-4 p-0">
                    {FONTS.map((font) => (
                        <li key={font.name}>
                            <div className="mb-1 flex justify-between text-sm">
                                <span>{font.name}</span>
                                <span className="font-semibold">
                                    {font.share}%
                                </span>
                            </div>
                            <ProgressBar
                                value={font.share}
                                color={font.color}
                                label={font.name + ' usage'}
                                className="h-1.5! [&>div]:opacity-70"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function ApprovalQueue() {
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

export default function AdminPersonalizations() {
    useEffect(() => {
        document.title = 'Design approvals | Northwind Admin';
    }, []);

    return (
        <>
            <a
                className="sr-only absolute top-0 left-0 z-30 m-2 inline-flex items-center bg-brand px-4 py-2 text-xs font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
                href="#dashboard-content"
            >
                Skip to content
            </a>

            <div
                className="flex min-h-screen overflow-x-clip"
                data-dashboard=""
            >
                <Sidebar activeNav="personalizations" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <PersonalizationsHeader />
                        <DesignStats />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <ApprovalTime />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <DesignTrends />
                            </div>
                        </div>

                        <ApprovalQueue />
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
