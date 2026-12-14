import Avatar from '@/components/common/admin/Avatar';
import Chart from '@/components/common/admin/Chart';
import Footer from '@/components/common/admin/Footer';
import PanelHeader from '@/components/common/admin/PanelHeader';
import ProgressBar from '@/components/common/admin/ProgressBar';
import RangeSwitch from '@/components/common/admin/RangeSwitch';
import Sidebar from '@/components/common/admin/Sidebar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Topbar from '@/components/common/admin/Topbar';
import Icon from '@/components/UI/Icon';






























import { ACTIVITY, ADMIN_NAME, CATEGORY_SHARE, DAILY_TARGET_CHART, KPI_CARDS, ORDERS, PERSONALIZATION_MIX_CHART, PRODUCTS, REVENUE_CHART, REVENUE_RANGES, SALES_CATEGORY_CHART, TOP_SHARE, TREND_TEXT } from '@/lib/adminData.jsx';
import { chartOptions, withRange } from '@/utils/adminHelpers';
import { default as React, useEffect, useMemo, useState } from 'react';
import { adminColorClasses } from '../../lib/adminStyles';















function StatCard({ card }) {
    const tone = card.tone || (card.trend === 'up' ? 'success' : 'danger');
    const sparkOptions = useMemo(() => {
        if (!card.sparkline) {
            return null;
        }

        return chartOptions({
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
                    {(card.prefix || '') + card.display + (card.suffix || '')}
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







function WelcomeBanner() {
    const targetOptions = useMemo(() => chartOptions(DAILY_TARGET_CHART), []);

    return (
        <section
            className="relative mb-6 overflow-hidden bg-brand p-6 text-white min-[992px]:p-12"
            aria-labelledby="welcomeTitle"
        >
            <div className="grid grid-cols-12 items-center gap-6">
                <div className="col-span-12 min-[1200px]:col-span-8">
                    <p className="mb-4 inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-white/60 uppercase">
                        <Icon name="zap" size={16} /> Monday, Nov 23
                    </p>
                    <h1
                        className="mb-3 font-display text-4xl leading-tight tracking-tight min-[768px]:text-5xl"
                        id="welcomeTitle"
                    >
                        Good morning, {ADMIN_NAME.split(' ')[0]}
                    </h1>
                    <p className="mb-6 text-sm leading-7 text-white/70 min-[768px]:text-base">
                        Your store is having a strong day. Here is what needs
                        your attention.
                    </p>

                    <ul className="mb-8 flex list-none flex-wrap gap-2 p-0 min-[768px]:gap-3">
                        <li className="border border-white/20 bg-white/5 px-3 py-1.5 text-xs min-[768px]:px-4 min-[768px]:py-2 min-[768px]:text-sm">
                            <span className="font-semibold">38</span> orders
                            today
                        </li>
                        <li className="border border-white/20 bg-white/5 px-3 py-1.5 text-xs min-[768px]:px-4 min-[768px]:py-2 min-[768px]:text-sm">
                            <span className="font-semibold">8</span> designs to
                            approve
                        </li>
                        <li className="border border-white/20 bg-white/5 px-3 py-1.5 text-xs min-[768px]:px-4 min-[768px]:py-2 min-[768px]:text-sm">
                            <span className="font-semibold">$2,140</span>{' '}
                            revenue today
                        </li>
                    </ul>

                    <div className="flex flex-col gap-3 min-[576px]:flex-row min-[576px]:flex-wrap">
                        <a
                            href="/admin/personalizations"
                            className="inline-flex items-center justify-center gap-3 bg-white px-6 py-3.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            <Icon name="palette" size={18} /> Review designs
                        </a>
                        <a
                            href="/admin/reports"
                            className="inline-flex items-center justify-center gap-3 border border-white/40 px-6 py-3.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            <Icon name="download" size={18} /> Daily report
                        </a>
                    </div>
                </div>

                <div className="col-span-12 min-[1200px]:col-span-4">
                    <div className="border border-white/20 bg-white/5 p-4 text-center">
                        <Chart
                            id="dailyTargetChart"
                            options={targetOptions}
                            label="Daily revenue target: 72% reached"
                        />
                        <p className="mb-0 text-sm">
                            $2,140 of $3,000 daily target
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function KpiCards() {
    return (
        <section className="mb-6" aria-label="Key performance indicators">
            <div className="grid grid-cols-12 gap-6">
                {KPI_CARDS.map((card) => (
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

function RevenueChart() {
    const [range, setRange] = useState('12m');
    const revenueOptions = useMemo(
        () => chartOptions(withRange(REVENUE_CHART, range)),
        [range],
    );

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="revenueChartTitle"
        >
            <PanelHeader
                title="Revenue overview"
                subtitle="Revenue compared with the previous period"
                id="revenueChartTitle"
            >
                <RangeSwitch
                    items={REVENUE_RANGES}
                    active={range}
                    label="Revenue period"
                    onChange={setRange}
                />
            </PanelHeader>

            <div className="p-6">
                <dl className="mb-2 grid grid-cols-12 gap-4">
                    <div className="col-span-6 col-span-12 min-[768px]:col-span-3">
                        <dt className="text-xs font-normal text-brand-muted">
                            This period
                        </dt>
                        <dd className="mb-0 font-display text-xl">$468.9k</dd>
                    </div>
                    <div className="col-span-6 col-span-12 min-[768px]:col-span-3">
                        <dt className="text-xs font-normal text-brand-muted">
                            Previous period
                        </dt>
                        <dd className="mb-0 font-display text-xl">$380.6k</dd>
                    </div>
                    <div className="col-span-6 col-span-12 min-[768px]:col-span-3">
                        <dt className="text-xs font-normal text-brand-muted">
                            Avg. order value
                        </dt>
                        <dd className="mb-0 font-display text-xl">$26.14</dd>
                    </div>
                    <div className="col-span-6 col-span-12 min-[768px]:col-span-3">
                        <dt className="text-xs font-normal text-brand-muted">
                            Growth
                        </dt>
                        <dd className="mb-0 font-display text-xl text-success">
                            +23.2%
                        </dd>
                    </div>
                </dl>

                <Chart
                    id="revenueChart"
                    options={revenueOptions}
                    label="Area chart of revenue for the current and previous period"
                />
            </div>
        </section>
    );
}

function SalesByCategory() {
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

function RecentOrders() {
    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="recentOrdersTitle"
        >
            <PanelHeader
                title="Recent orders"
                subtitle="Latest 6 orders across all channels"
                id="recentOrdersTitle"
            >
                <a
                    href="/admin/orders"
                    className="inline-flex items-center gap-2 border-b border-brand pb-1 text-xs font-medium text-brand no-underline transition-colors hover:text-brand-muted"
                >
                    View all <Icon name="arrow-right" size={14} />
                </a>
            </PanelHeader>

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm">
                    <caption className="sr-only">Recent orders</caption>
                    <thead className="whitespace-nowrap">
                        <tr className="border-b border-brand/10 text-xs text-brand-muted">
                            <th scope="col" className="px-6 py-3 font-medium">
                                Order
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Customer
                            </th>
                            <th
                                scope="col"
                                className="hidden px-6 py-3 font-medium min-[1600px]:table-cell"
                            >
                                Personalization
                            </th>
                            <th
                                scope="col"
                                className="px-6 py-3 text-right font-medium"
                            >
                                Total
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Status
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {ORDERS.slice(0, 6).map((order) => (
                            <tr
                                className="border-b border-brand/10 transition-colors last:border-0 hover:bg-brand-background/70"
                                key={order.id}
                            >
                                <td className="px-6 py-3.5 whitespace-nowrap">
                                    <a
                                        href="/admin/order-detail"
                                        className="font-medium text-brand no-underline hover:underline"
                                    >
                                        #{order.id}
                                    </a>
                                    <span className="block text-xs text-brand-muted">
                                        {order.date}
                                    </span>
                                </td>
                                <td className="px-6 py-3.5">
                                    <div className="flex items-center gap-2">
                                        <Avatar
                                            name={order.customer}
                                            color={order.color}
                                            size="sm"
                                        />
                                        <span className="whitespace-nowrap">
                                            {order.customer}
                                        </span>
                                    </div>
                                </td>
                                <td className="hidden px-6 py-3.5 text-sm text-brand-muted min-[1600px]:table-cell">
                                    {order.personalization}
                                </td>
                                <td className="px-6 py-3.5 text-right font-medium tabular-nums">
                                    ${order.total}
                                </td>
                                <td className="px-6 py-3.5">
                                    <StatusBadge status={order.status} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

function TopProducts() {
    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="topProductsTitle"
        >
            <PanelHeader
                title="Top products"
                subtitle="By units sold this month"
                id="topProductsTitle"
            >
                <a
                    href="/admin/products"
                    className="inline-flex items-center border-b border-brand pb-1 text-xs font-medium text-brand no-underline transition-colors hover:text-brand-muted"
                >
                    See all
                </a>
            </PanelHeader>

            <div className="p-6">
                <ol className="mb-0 grid list-none gap-4 p-0">
                    {PRODUCTS.slice(0, 5).map((product, index) => (
                        <li key={product.sku}>
                            <div className="mb-2 flex items-center gap-4">
                                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs text-white">
                                    {index + 1}
                                </span>
                                <div className="min-w-0 grow">
                                    <p className="mb-0 truncate text-sm font-medium">
                                        {product.name}
                                    </p>
                                    <p className="mb-0 text-xs text-brand-muted">
                                        {product.sold} sold · ${product.revenue}
                                    </p>
                                </div>
                            </div>
                            <div className="ps-11 opacity-60">
                                <ProgressBar
                                    value={TOP_SHARE[index]}
                                    color={product.color}
                                    label={
                                        product.name + ' share of top seller'
                                    }
                                    className="h-1!"
                                />
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

function PersonalizationMix() {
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

function ActivityFeed() {
    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="activityTitle"
        >
            <PanelHeader
                title="Activity"
                subtitle="What happened in the store today"
                id="activityTitle"
            />

            <div className="p-6">
                <ul className="mb-0 list-none p-0">
                    {ACTIVITY.map((item) => (
                        <li
                            className="dash-timeline-item relative flex gap-4 pb-4"
                            key={item.time}
                        >
                            <span
                                className={
                                    'inline-flex shrink-0 self-start p-2 ' +
                                    adminColorClasses(item.color)
                                }
                            >
                                <Icon name={item.icon} size={14} />
                            </span>
                            <div>
                                <p className="mb-0 text-sm">{item.text}</p>
                                <p className="mb-0 text-xs text-brand-muted">
                                    {item.time}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default function AdminDashboard() {
    useEffect(() => {
        document.title = 'Dashboard | Northwind Admin';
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
                <Sidebar activeNav="dashboard" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <WelcomeBanner />
                        <KpiCards />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <RevenueChart />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <SalesByCategory />
                            </div>
                        </div>

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <RecentOrders />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <TopProducts />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <PersonalizationMix />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <ActivityFeed />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
