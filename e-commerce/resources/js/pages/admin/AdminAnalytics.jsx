import Chart from '@/components/common/admin/Chart';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import PanelHeader from '@/components/common/admin/PanelHeader';
import ProgressBar from '@/components/common/admin/ProgressBar';
import RangeSwitch from '@/components/common/admin/RangeSwitch';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';
import Icon from '@/components/UI/Icon';

import {
    ANALYTICS_CRUMBS,
    CONVERSION_FUNNEL_CHART,
    COUNTRIES,
    DEVICE_SPLIT_CHART,
    DEVICES,
    ORDERS_HEATMAP_CHART,
    SESSIONS_CHART,
    SESSIONS_RANGES,
    SOURCES,
    TRAFFIC_CARDS,
    TRAFFIC_SOURCES_CHART,
    TREND_TEXT,
} from '@/lib/adminData.jsx';
import { chartOptions, withRange } from '@/utils/adminHelpers';
import { useEffect, useMemo, useState } from 'react';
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

function AnalyticsToolbar() {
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

function TrafficStats() {
    return (
        <section className="mb-6" aria-label="Traffic indicators">
            <div className="grid grid-cols-12 gap-6">
                {TRAFFIC_CARDS.map((card) => (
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

function SessionsChart() {
    const [range, setRange] = useState('7d');
    const sessionsOptions = useMemo(
        () => chartOptions(withRange(SESSIONS_CHART, range)),
        [range],
    );

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="sessionsChartTitle"
        >
            <PanelHeader
                title="Sessions vs. orders"
                subtitle="How traffic turns into orders"
                id="sessionsChartTitle"
            >
                <RangeSwitch
                    items={SESSIONS_RANGES}
                    active={range}
                    label="Sessions period"
                    onChange={setRange}
                />
            </PanelHeader>

            <div className="p-6">
                <Chart
                    id="sessionsChart"
                    options={sessionsOptions}
                    label="Combined chart of sessions and orders"
                />
            </div>
        </section>
    );
}

function TrafficSources() {
    const sourcesOptions = useMemo(
        () => chartOptions(TRAFFIC_SOURCES_CHART),
        [],
    );

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="trafficSourcesTitle"
        >
            <PanelHeader
                title="Traffic sources"
                subtitle="Share of sessions by channel"
                id="trafficSourcesTitle"
            />

            <div className="p-6">
                <Chart
                    id="trafficSourcesChart"
                    options={sourcesOptions}
                    label="Radial chart of traffic share by channel"
                />

                <ul className="mt-4 mb-0 grid list-none gap-2 p-0">
                    {SOURCES.map((source) => (
                        <li
                            className="flex items-center gap-2 text-sm"
                            key={source.name}
                        >
                            <span
                                className={
                                    'bg- inline-flex shrink-0 p-1' +
                                    source.color +
                                    '-subtle text-' +
                                    source.color +
                                    '-emphasis'
                                }
                            >
                                <Icon name={source.icon} size={12} />
                            </span>
                            <span className="grow">{source.name}</span>
                            <span className="text-brand-muted">
                                {source.sessions}
                            </span>
                            <span className="text-right font-semibold">
                                {source.value}%
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function ConversionFunnel() {
    const funnelOptions = useMemo(
        () => chartOptions(CONVERSION_FUNNEL_CHART),
        [],
    );

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="conversionFunnelTitle"
        >
            <PanelHeader
                title="Conversion funnel"
                subtitle="From visit to completed order"
                id="conversionFunnelTitle"
            />

            <div className="p-6">
                <Chart
                    id="conversionFunnelChart"
                    options={funnelOptions}
                    label="Funnel chart from visit to purchase"
                />

                <p className="mt-2 mb-0 text-sm text-brand-muted">
                    Overall conversion:{' '}
                    <span className="font-semibold text-brand">5.0%</span> ·
                    Designer to cart:{' '}
                    <span className="font-semibold text-brand">47%</span>
                </p>
            </div>
        </section>
    );
}

function OrdersHeatmap() {
    const heatmapOptions = useMemo(
        () => chartOptions(ORDERS_HEATMAP_CHART),
        [],
    );

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="ordersHeatmapTitle"
        >
            <PanelHeader
                title="Peak ordering hours"
                subtitle="Average orders by weekday and hour"
                id="ordersHeatmapTitle"
            />

            <div className="p-6">
                <Chart
                    id="ordersHeatmapChart"
                    options={heatmapOptions}
                    label="Heatmap of orders by weekday and hour"
                />
            </div>
        </section>
    );
}

function TopCountries() {
    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="topCountriesTitle"
        >
            <PanelHeader
                title="Top countries"
                subtitle="Where your customers order from"
                id="topCountriesTitle"
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">
                        Sessions, orders and revenue by country
                    </caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">Country</th>
                            <th scope="col" className="text-right">
                                Sessions
                            </th>
                            <th scope="col" className="text-right">
                                Orders
                            </th>
                            <th scope="col" className="text-right">
                                Revenue
                            </th>
                            <th scope="col" className="w-1/4">
                                Share
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {COUNTRIES.map((country) => (
                            <tr
                                className="transition-colors hover:bg-brand-background/70"
                                key={country.code}
                            >
                                <th scope="row" className="font-normal">
                                    <span className="inline-flex items-center gap-2">
                                        <span
                                            className={
                                                'inline-flex items-center px-3 py-1.5 text-xs font-medium whitespace-nowrap ' +
                                                adminColorClasses(country.color)
                                            }
                                        >
                                            {country.code}
                                        </span>
                                        {country.name}
                                    </span>
                                </th>
                                <td className="text-right">
                                    {country.sessions}
                                </td>
                                <td className="text-right">{country.orders}</td>
                                <td className="text-right font-semibold">
                                    {country.revenue}
                                </td>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <ProgressBar
                                            value={country.share}
                                            color={country.color}
                                            label={
                                                country.name + ' revenue share'
                                            }
                                            className="grow"
                                        />
                                        <span className="w-10 shrink-0 text-right text-sm">
                                            {country.share}%
                                        </span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

function DeviceSplit() {
    const deviceOptions = useMemo(() => chartOptions(DEVICE_SPLIT_CHART), []);

    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="deviceSplitTitle"
        >
            <PanelHeader
                title="Devices"
                subtitle="Sessions and conversion by device"
                id="deviceSplitTitle"
            />

            <div className="p-6">
                <Chart
                    id="deviceSplitChart"
                    options={deviceOptions}
                    label="Pie chart of sessions by device"
                />

                <ul className="mt-4 mb-0 grid list-none gap-2 p-0">
                    {DEVICES.map((device) => (
                        <li
                            className="flex items-center gap-4 border border-brand/10 p-2"
                            key={device.name}
                        >
                            <span
                                className={
                                    'bg- inline-flex shrink-0 p-2' +
                                    device.color +
                                    '-subtle text-' +
                                    device.color +
                                    '-emphasis'
                                }
                            >
                                <Icon name={device.icon} size={16} />
                            </span>
                            <span className="grow">
                                <span className="block text-sm font-semibold">
                                    {device.name}
                                </span>
                                <span className="block text-sm text-brand-muted">
                                    Conversion {device.conversion}
                                </span>
                            </span>
                            <span className="font-semibold">
                                {device.value}%
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default function AdminAnalytics() {
    useEffect(() => {
        document.title = 'Analytics | Northwind Admin';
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
                <Sidebar activeNav="analytics" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <AnalyticsToolbar />
                        <TrafficStats />

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <SessionsChart />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <TrafficSources />
                            </div>
                        </div>

                        <div className="mb-6 grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-5">
                                <ConversionFunnel />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-7">
                                <OrdersHeatmap />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <TopCountries />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <DeviceSplit />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
