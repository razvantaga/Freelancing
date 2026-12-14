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

import { CUSTOMER_ORDERS, FAVOURITES, KPIS, MONTHS } from '@/lib/adminData.jsx';
import { chartOptions } from '@/utils/adminHelpers';
import { useEffect, useMemo } from 'react';
import { adminColorClasses } from '../../lib/adminStyles';

function CustomerDetailHeader() {
    return (
        <PageHeading
            title="Maria Ionescu"
            subtitle="Customer since March 2024"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Customers', url: '/admin/customers' },
                { label: 'Maria Ionescu' },
            ]}
        >
            <a
                href="mailto:maria.ionescu@example.com"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="mail" size={16} /> Send email
            </a>
            <a
                href="/admin/marketing"
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="tag" size={16} /> Send coupon
            </a>
        </PageHeading>
    );
}

function ProfileCard() {
    return (
        <section
            className="min-w-0 overflow-hidden border border-brand/10 bg-white text-brand"
            aria-labelledby="profileCardTitle"
        >
            <div
                className="h-24 border-b border-brand/10 bg-brand-light/70"
                aria-hidden="true"
            />
            <div className="p-4 pt-0 text-center">
                <div className="relative dash-profile-avatar mb-4 inline-flex rounded-full border-4 border-white bg-white">
                    <Avatar name="Maria Ionescu" color="primary" size="xl" />
                </div>
                <h2
                    className="mb-1 font-display text-2xl"
                    id="profileCardTitle"
                >
                    Maria Ionescu
                </h2>
                <p className="mb-2 text-sm text-brand-muted">
                    Bucharest, Romania
                </p>
                <StatusBadge status="VIP" />

                <ul className="mt-4 mb-0 grid list-none gap-2 border-t border-brand/10 p-0 pt-4 text-left text-sm">
                    <li className="flex items-center gap-2">
                        <Icon
                            name="mail"
                            size={16}
                            className="text-brand-muted"
                        />{' '}
                        <a
                            href="mailto:maria.ionescu@example.com"
                            className="break-all"
                        >
                            maria.ionescu@example.com
                        </a>
                    </li>
                    <li className="flex items-center gap-2">
                        <Icon
                            name="phone"
                            size={16}
                            className="text-brand-muted"
                        />{' '}
                        +40 721 000 111
                    </li>
                    <li className="flex items-center gap-2">
                        <Icon
                            name="map-pin"
                            size={16}
                            className="text-brand-muted"
                        />{' '}
                        Str. Exemplu 12, Bucharest
                    </li>
                    <li className="flex items-center gap-2">
                        <Icon
                            name="check-circle"
                            size={16}
                            className="text-success"
                        />{' '}
                        Subscribed to newsletter
                    </li>
                </ul>
            </div>
        </section>
    );
}

function FavouriteProducts() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="favouriteProductsTitle"
        >
            <PanelHeader
                title="Favourite products"
                subtitle="Most ordered by this customer"
                id="favouriteProductsTitle"
            />

            <div className="p-6">
                <ul className="mb-0 grid list-none gap-4 p-0">
                    {FAVOURITES.map((product) => (
                        <li key={product.name}>
                            <div className="mb-1 flex justify-between text-sm">
                                <span className="font-semibold">
                                    {product.name}
                                </span>
                                <span className="text-brand-muted">
                                    {product.orders} orders
                                </span>
                            </div>
                            <ProgressBar
                                value={product.share}
                                color={product.color}
                                label={product.name + ' order share'}
                                className="h-1.5! [&>div]:opacity-70"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function CustomerKpis() {
    return (
        <section aria-label="Customer indicators">
            <div className="grid grid-cols-12 gap-4">
                {KPIS.map((kpi) => (
                    <div
                        className="col-span-6 col-span-12 min-[992px]:col-span-3"
                        key={kpi.label}
                    >
                        <div className="h-full min-w-0 border border-brand/10 bg-white text-brand">
                            <div className="p-6">
                                <span
                                    className={
                                        'mb-4 inline-flex shrink-0 p-2 ' +
                                        adminColorClasses(kpi.color)
                                    }
                                >
                                    <Icon name={kpi.icon} size={18} />
                                </span>
                                <p className="mb-2 text-xs font-medium tracking-[0.12em] text-brand-muted uppercase">
                                    {kpi.label}
                                </p>
                                <p className="mb-0 font-display text-2xl">
                                    {kpi.prefix}
                                    {kpi.display}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

function SpendingChart() {
    const options = useMemo(
        () =>
            chartOptions({
                type: 'area',
                height: 260,
                colors: ['accent'],
                format: 'currency',
                series: [
                    {
                        name: 'Spent',
                        data: [62, 0, 48, 95, 0, 71, 124, 39, 88, 0, 156, 87],
                    },
                ],
                categories: MONTHS,
            }),
        [],
    );

    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="spendingChartTitle"
        >
            <PanelHeader
                title="Spending history"
                subtitle="Amount spent per month, last 12 months"
                id="spendingChartTitle"
            />

            <div className="p-6">
                <Chart
                    id="spendingChart"
                    options={options}
                    label="Area chart of monthly spending for this customer"
                />
            </div>
        </section>
    );
}

function CustomerOrders() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="customerOrdersTitle"
        >
            <PanelHeader
                title="Order history"
                subtitle="18 orders in total"
                id="customerOrdersTitle"
            >
                <a
                    href="/admin/orders"
                    className="inline-flex items-center border-b border-brand pb-1 text-xs font-medium text-brand no-underline transition-colors hover:text-brand-muted"
                >
                    View all
                </a>
            </PanelHeader>

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_td]:whitespace-nowrap [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">
                        Orders placed by this customer
                    </caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">Order</th>
                            <th scope="col">Date</th>
                            <th scope="col" className="text-right">
                                Items
                            </th>
                            <th scope="col" className="text-right">
                                Total
                            </th>
                            <th scope="col">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {CUSTOMER_ORDERS.map((order) => (
                            <tr
                                className="transition-colors hover:bg-brand-background/70"
                                key={order.id}
                            >
                                <td>
                                    <a
                                        href="/admin/order-detail"
                                        className="font-semibold no-underline"
                                    >
                                        #{order.id}
                                    </a>
                                </td>
                                <td className="text-sm text-brand-muted">
                                    {order.date}
                                </td>
                                <td className="text-right">{order.items}</td>
                                <td className="text-right font-semibold">
                                    ${order.total}
                                </td>
                                <td>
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

export default function AdminCustomerDetail() {
    useEffect(() => {
        document.title = 'Maria Ionescu | Northwind Admin';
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
                <Sidebar activeNav="customers" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <CustomerDetailHeader />

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-4">
                                <ProfileCard />
                                <FavouriteProducts />
                            </div>
                            <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-8">
                                <CustomerKpis />
                                <SpendingChart />
                                <CustomerOrders />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
