import Icon from '@/components/UI/Icon';
import Avatar from '@/components/common/admin/Avatar';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import PanelHeader from '@/components/common/admin/PanelHeader';
import Sidebar from '@/components/common/admin/Sidebar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Topbar from '@/components/common/admin/Topbar';















import { DESIGNS, ORDER_ITEMS, TIMELINE_EVENTS } from '@/lib/adminData.jsx';
import React, { useEffect } from 'react';
import { adminAspectClass, adminColorClasses } from '../../lib/adminStyles';

/* Helper components */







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
                className="flex items-center justify-center p-2 text-center text-sm text-brand-muted/70"
                role="img"
                aria-label={label}
            >
                {label}
            </div>
        </div>
    );
}







/* Layout */







/* Sections */

function OrderHeader() {
    return (
        <PageHeading
            title="Order #NW-10482"
            subtitle="Placed on Nov 23, 2026 at 09:14 · Online store"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Orders', url: '/admin/orders' },
                { label: '#NW-10482' },
            ]}
        >
            <StatusBadge status="Processing" />
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="printer" size={16} /> Print invoice
            </button>
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="truck" size={16} /> Mark as shipped
            </button>
        </PageHeading>
    );
}

function OrderItems() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="orderItemsTitle"
        >
            <PanelHeader
                title="Items"
                subtitle="3 products, 4 units"
                id="orderItemsTitle"
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">
                        Products in this order
                    </caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">Product</th>
                            <th
                                scope="col"
                                className="hidden min-[768px]:table-cell"
                            >
                                Personalization
                            </th>
                            <th scope="col" className="text-right">
                                Price
                            </th>
                            <th scope="col" className="text-right">
                                Qty
                            </th>
                            <th scope="col" className="text-right">
                                Total
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {ORDER_ITEMS.map((item) => (
                            <tr
                                className="transition-colors hover:bg-brand-background/70"
                                key={item.sku}
                            >
                                <td>
                                    <div className="flex items-center gap-4">
                                        <div
                                            className="flex dash-thumb shrink-0 items-center justify-center bg-brand-light/60 text-brand-muted"
                                            role="img"
                                            aria-label={item.name}
                                        >
                                            <Icon name="package" size={20} />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="mb-0 font-semibold whitespace-nowrap">
                                                {item.name}
                                            </p>
                                            <p className="mb-0 text-sm text-brand-muted">
                                                {item.variant} · {item.sku}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="hidden text-sm text-brand-muted min-[768px]:table-cell">
                                    {item.personalization}
                                </td>
                                <td className="text-right">${item.price}</td>
                                <td className="text-right">{item.qty}</td>
                                <td className="text-right font-semibold">
                                    ${item.total}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

function OrderPersonalization() {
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

function OrderTimeline() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="orderTimelineTitle"
        >
            <PanelHeader
                title="Timeline"
                subtitle="Order history and internal notes"
                id="orderTimelineTitle"
            />

            <div className="p-6">
                <form className="mb-6 flex gap-2" action="#">
                    <label htmlFor="orderNote" className="sr-only">
                        Add an internal note
                    </label>
                    <input
                        type="text"
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id="orderNote"
                        name="note"
                        placeholder="Add an internal note..."
                    />
                    <button
                        type="submit"
                        className="inline-flex shrink-0 items-center justify-center gap-2 border border-brand bg-brand px-5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                        Post
                    </button>
                </form>

                <ul className="mb-0 list-none p-0">
                    {TIMELINE_EVENTS.map((event) => (
                        <li
                            className="dash-timeline-item relative flex gap-4 pb-4"
                            key={event.title}
                        >
                            <span
                                className={
                                    'inline-flex h-8 w-8 shrink-0 items-center justify-center self-start ' +
                                    adminColorClasses(event.color)
                                }
                            >
                                <Icon name={event.icon} size={14} />
                            </span>
                            <div>
                                <p className="mb-0 text-sm font-semibold">
                                    {event.title}
                                </p>
                                <p className="mb-0 text-sm text-brand-muted">
                                    {event.text}
                                </p>
                                <p className="mb-0 text-sm text-brand-muted/70">
                                    {event.time}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function CustomerCard() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="orderCustomerTitle"
        >
            <PanelHeader title="Customer" id="orderCustomerTitle">
                <a
                    href="/admin/customer-detail"
                    className="inline-flex items-center justify-center gap-2 border border-0 bg-transparent px-0 px-3 py-1.5 text-xs font-medium text-brand no-underline underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                    View profile
                </a>
            </PanelHeader>

            <div className="p-6">
                <div className="mb-4 flex items-center gap-4">
                    <Avatar name="Maria Ionescu" color="primary" size="lg" />
                    <div>
                        <p className="mb-0 font-semibold">Maria Ionescu</p>
                        <p className="mb-1 text-sm text-brand-muted">
                            18 orders · $1,284.50 spent
                        </p>
                        <StatusBadge status="VIP" />
                    </div>
                </div>

                <ul className="mb-6 grid list-none gap-2 p-0 text-sm">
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
                </ul>

                <h3 className="text-sm font-semibold">Shipping address</h3>
                <address className="mb-6 text-sm text-brand-muted">
                    Maria Ionescu
                    <br />
                    Str. Exemplu 12, Ap. 4<br />
                    010101 Bucharest, Romania
                </address>

                <h3 className="text-sm font-semibold">Delivery</h3>
                <p className="mb-0 flex items-center gap-2 text-sm text-brand-muted">
                    <Icon name="truck" size={16} /> Express courier · 1–2
                    business days
                </p>
            </div>
        </section>
    );
}

function PaymentSummary() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="orderPaymentTitle"
        >
            <PanelHeader title="Payment" id="orderPaymentTitle">
                <StatusBadge status="Paid" />
            </PanelHeader>

            <div className="p-6">
                <dl className="mb-4 text-sm">
                    <div className="flex justify-between gap-4 py-1">
                        <dt className="font-normal text-brand-muted">
                            Subtotal (4 items)
                        </dt>
                        <dd className="mb-0 font-semibold">$76.60</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1">
                        <dt className="font-normal text-brand-muted">
                            Personalization fee
                        </dt>
                        <dd className="mb-0 font-semibold">$6.00</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1">
                        <dt className="font-normal text-brand-muted">
                            Shipping
                        </dt>
                        <dd className="mb-0 font-semibold">$9.90</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1">
                        <dt className="font-normal text-brand-muted">
                            Discount{' '}
                            <span className="inline-flex items-center bg-accent/10 px-2 py-1 text-xs font-medium text-accent">
                                WELCOME10
                            </span>
                        </dt>
                        <dd className="mb-0 font-semibold text-success">
                            −$5.80
                        </dd>
                    </div>
                    <div className="mt-2 flex justify-between gap-4 border-t border-brand/10 pt-2 font-display text-2xl">
                        <dt>Total</dt>
                        <dd className="mb-0">$86.70</dd>
                    </div>
                </dl>

                <div className="flex items-center gap-4 bg-brand-light/30 p-4">
                    <span className="inline-flex shrink-0 bg-primary/10 p-2 text-brand">
                        <Icon name="credit-card" size={16} />
                    </span>
                    <div className="text-sm">
                        <p className="mb-0 font-semibold">Visa ending 4242</p>
                        <p className="mb-0 text-brand-muted">
                            Captured Nov 23, 09:14
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-danger py-2.5 text-xs font-medium tracking-[0.12em] text-danger uppercase transition-colors hover:bg-danger/10 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                    <Icon name="refresh" size={16} /> Issue refund
                </button>
            </div>
        </section>
    );
}

export default function AdminOrderDetail() {
    useEffect(() => {
        document.title = 'Order #NW-10482 | Northwind Admin';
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
                <Sidebar activeNav="orders" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <OrderHeader />

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-8">
                                <OrderItems />
                                <OrderPersonalization />
                                <OrderTimeline />
                            </div>
                            <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-4">
                                <CustomerCard />
                                <PaymentSummary />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
