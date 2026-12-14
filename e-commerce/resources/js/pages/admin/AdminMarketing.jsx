import Chart from '@/components/common/admin/Chart';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import PanelHeader from '@/components/common/admin/PanelHeader';
import ProgressBar from '@/components/common/admin/ProgressBar';
import RangeSwitch from '@/components/common/admin/RangeSwitch';
import Sidebar from '@/components/common/admin/Sidebar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Topbar from '@/components/common/admin/Topbar';
import Icon from '@/components/UI/Icon';

import {
    CAMPAIGN_CARDS,
    CAMPAIGN_METRICS,
    CAMPAIGN_PERFORMANCE_CHART,
    CHANNEL_ROI_CHART,
    COPY_FEEDBACK_DURATION,
    COUPONS,
    TREND_TEXT,
} from '@/lib/adminData.jsx';
import { buildOptions } from '@/utils/adminHelpers';
import { useEffect, useMemo, useState } from 'react';

function StatCard({ card }) {
    const tone = card.tone || (card.trend === 'up' ? 'success' : 'danger');
    const sparklineOptions = useMemo(() => {
        if (!card.sparkline) {
            return null;
        }

        return buildOptions({
            type: 'area',
            sparkline: true,
            height: 44,
            colors: [card.color],
            format: card.format || 'number',
            series: [{ name: card.label, data: card.sparkline }],
        });
    }, [card]);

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
                    {card.prefix || ''}
                    {card.display}
                    {card.suffix || ''}
                </p>

                <div className="mt-auto flex items-end justify-between gap-2">
                    <p className="mb-0 text-xs text-brand-muted">
                        <span
                            className={`inline-flex items-center gap-1 font-medium ${TREND_TEXT[tone] || 'text-brand'}`}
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
                    {sparklineOptions && (
                        <div className="dash-sparkline shrink-0 overflow-hidden">
                            <Chart
                                id={`${card.id}Spark`}
                                options={sparklineOptions}
                                label={`${card.label} trend`}
                                className="h-full min-h-0"
                            />
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}

function CopyButton({ code }) {
    const [status, setStatus] = useState('idle');

    useEffect(() => {
        if (status === 'idle') {
            return undefined;
        }

        const timer = setTimeout(
            () => setStatus('idle'),
            COPY_FEEDBACK_DURATION,
        );

        return () => clearTimeout(timer);
    }, [status]);

    function handleClick() {
        if (!navigator.clipboard) {
            console.error('CopyButton: Clipboard API is not available');
            setStatus('failed');
            return;
        }

        navigator.clipboard
            .writeText(code)
            .then(() => setStatus('copied'))
            .catch((error) => {
                console.error(`CopyButton: could not copy "${code}"`, error);
                setStatus('failed');
            });
    }

    const labels = {
        idle: `Copy code ${code}`,
        copied: `Copied ${code}`,
        failed: `Could not copy ${code}`,
    };
    const stateClass =
        status === 'copied'
            ? ' text-success'
            : status === 'failed'
              ? ' text-danger'
              : '';

    return (
        <button
            type="button"
            className={`inline-flex items-center justify-center gap-2 border border-0 border-brand/10 bg-white font-medium text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 p-2${stateClass}`}
            aria-label={labels[status]}
            onClick={handleClick}
        >
            <Icon name="copy" size={16} />
        </button>
    );
}

function MarketingHeader() {
    return (
        <PageHeading
            title="Campaigns & coupons"
            subtitle="Promotions, discount codes and their results"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Campaigns & coupons' },
            ]}
        >
            <a
                href="#couponForm"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="tag" size={16} /> New coupon
            </a>
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="megaphone" size={16} /> New campaign
            </button>
        </PageHeading>
    );
}

function CampaignStats() {
    return (
        <section className="mb-6" aria-label="Marketing indicators">
            <div className="grid grid-cols-12 gap-6">
                {CAMPAIGN_CARDS.map((card) => (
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

function CampaignPerformance() {
    const [range, setRange] = useState('revenue');
    const options = useMemo(
        () =>
            buildOptions({
                ...CAMPAIGN_PERFORMANCE_CHART,
                ...CAMPAIGN_PERFORMANCE_CHART.ranges[range],
            }),
        [range],
    );

    function handleRangeSelect(key) {
        if (!CAMPAIGN_PERFORMANCE_CHART.ranges[key]) {
            console.warn(`CampaignPerformance: range "${key}" is not defined`);
            return;
        }

        setRange(key);
    }

    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="campaignPerformanceTitle"
        >
            <PanelHeader
                title="Campaign performance"
                subtitle="Revenue generated by each active campaign"
                id="campaignPerformanceTitle"
            >
                <RangeSwitch
                    items={CAMPAIGN_METRICS}
                    active={range}
                    label="Campaign metric"
                    onChange={handleRangeSelect}
                />
            </PanelHeader>

            <div className="p-6">
                <Chart
                    id="campaignPerformanceChart"
                    options={options}
                    label="Horizontal bar chart of revenue per campaign"
                />
            </div>
        </section>
    );
}

const CHANNEL_ROI_OPTIONS = buildOptions(CHANNEL_ROI_CHART);

function ChannelRoi() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="channelRoiTitle"
        >
            <PanelHeader
                title="Channel mix"
                subtitle="Score per channel (0–100)"
                id="channelRoiTitle"
            />

            <div className="p-6">
                <Chart
                    id="channelRoiChart"
                    options={CHANNEL_ROI_OPTIONS}
                    label="Radar chart comparing reach and conversion per marketing channel"
                />
            </div>
        </section>
    );
}

function CouponsTable() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="couponsTableTitle"
        >
            <PanelHeader
                title="Coupons"
                subtitle="5 discount codes"
                id="couponsTableTitle"
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:hover]:bg-brand-light/30 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">
                        Discount codes and usage
                    </caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">Code</th>
                            <th scope="col">Discount</th>
                            <th scope="col" className="w-1/4">
                                Usage
                            </th>
                            <th
                                scope="col"
                                className="hidden min-[768px]:table-cell"
                            >
                                Expires
                            </th>
                            <th scope="col">Status</th>
                            <th scope="col">
                                <span className="sr-only">Actions</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {COUPONS.map((coupon) => {
                            const usage = coupon.limit
                                ? Math.round((coupon.used / coupon.limit) * 100)
                                : 0;

                            return (
                                <tr
                                    className="transition-colors hover:bg-brand-background/70"
                                    key={coupon.code}
                                >
                                    <td>
                                        <span className="bg-primary/10 px-2 py-1 font-mono text-sm font-semibold text-brand">
                                            {coupon.code}
                                        </span>
                                    </td>
                                    <td className="text-sm whitespace-nowrap">
                                        {coupon.discount}
                                    </td>
                                    <td>
                                        <span className="mb-1 block min-w-24 text-sm whitespace-nowrap">
                                            {coupon.used} / {coupon.limit}
                                        </span>
                                        <ProgressBar
                                            value={usage}
                                            color={coupon.color}
                                            label={`${coupon.code} usage`}
                                            className="h-1.5! [&>div]:opacity-70"
                                        />
                                    </td>
                                    <td className="hidden text-sm whitespace-nowrap text-brand-muted min-[768px]:table-cell">
                                        {coupon.expires}
                                    </td>
                                    <td>
                                        <StatusBadge status={coupon.status} />
                                    </td>
                                    <td className="text-right">
                                        <CopyButton code={coupon.code} />
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

function CouponForm() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="couponFormTitle"
        >
            <PanelHeader title="Create coupon" id="couponFormTitle" />

            <form
                className="p-6"
                id="couponForm"
                action="/admin/marketing"
                method="post"
            >
                <div className="mb-4">
                    <label
                        htmlFor="couponCode"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Code
                    </label>
                    <input
                        type="text"
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand uppercase outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id="couponCode"
                        name="code"
                        placeholder="e.g. GIFT15"
                        pattern="[A-Za-z0-9]{4,20}"
                        required
                        aria-describedby="couponCodeHelp"
                    />
                    <div
                        id="couponCodeHelp"
                        className="mt-1.5 block text-sm text-brand-muted"
                    >
                        4–20 letters or digits, no spaces.
                    </div>
                </div>
                <div className="mb-4 grid grid-cols-12 gap-4">
                    <div className="col-span-12 min-[576px]:col-span-6 min-[1200px]:col-span-12 min-[1600px]:col-span-6">
                        <label
                            htmlFor="couponType"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Type
                        </label>
                        <div className="relative">
                            <select
                                className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                                id="couponType"
                                name="type"
                            >
                                <option value="percent">Percentage</option>
                                <option value="fixed">Fixed amount</option>
                                <option value="shipping">Free shipping</option>
                            </select>
                            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                                <Icon name="chevron-down" size={16} />
                            </span>
                        </div>
                    </div>
                    <div className="col-span-12 min-[576px]:col-span-6 min-[1200px]:col-span-12 min-[1600px]:col-span-6">
                        <label
                            htmlFor="couponValue"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Value
                        </label>
                        <input
                            type="number"
                            className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                            id="couponValue"
                            name="value"
                            min="0"
                            step="0.01"
                            placeholder="15"
                        />
                    </div>
                    <div className="col-span-12 min-[576px]:col-span-6 min-[1200px]:col-span-12 min-[1600px]:col-span-6">
                        <label
                            htmlFor="couponLimit"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Usage limit
                        </label>
                        <input
                            type="number"
                            className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                            id="couponLimit"
                            name="limit"
                            min="1"
                            placeholder="500"
                        />
                    </div>
                    <div className="col-span-12 min-[576px]:col-span-6 min-[1200px]:col-span-12 min-[1600px]:col-span-6">
                        <label
                            htmlFor="couponExpires"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Expires on
                        </label>
                        <input
                            type="date"
                            className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                            id="couponExpires"
                            name="expires"
                        />
                    </div>
                </div>
                <div className="mb-6 flex items-center gap-2">
                    <input
                        className="h-4 w-4 accent-brand"
                        type="checkbox"
                        role="switch"
                        id="couponPersonalizedOnly"
                        name="personalized_only"
                    />
                    <label
                        className="text-sm text-brand"
                        htmlFor="couponPersonalizedOnly"
                    >
                        Only for personalized products
                    </label>
                </div>
                <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 border border-brand bg-brand px-4 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                    Create coupon
                </button>
            </form>
        </section>
    );
}

export default function AdminMarketing() {
    useEffect(() => {
        document.title = 'Campaigns & coupons | Northwind Admin';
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
                <Sidebar activeNav="marketing" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <MarketingHeader />
                        <CampaignStats />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <CampaignPerformance />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <ChannelRoi />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <CouponsTable />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <CouponForm />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
