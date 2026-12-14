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






























import { DISTRIBUTION, REVIEWS, SENTIMENT_CHART } from '@/lib/adminData.jsx';
import { buildOptions } from '@/utils/adminHelpers';
import { default as React, useEffect, useState } from 'react';








function Rating({ value, reviews = 0, size = 14 }) {
    const filled = Math.floor(value);

    return (
        <div className="flex items-center gap-1 text-sm">
            <span className="inline-flex text-warning">
                {[1, 2, 3, 4, 5].map((index) => (
                    <Icon
                        name={index <= filled ? 'star-fill' : 'star'}
                        size={size}
                        key={index}
                    />
                ))}
            </span>
            <span className="sr-only">Rated {value} out of 5</span>
            {reviews > 0 && (
                <span className="text-brand-muted">({reviews})</span>
            )}
        </div>
    );
}







function TableFooter({
    shown,
    total,
    pages,
    current = 1,
    label = 'Table pagination',
}) {
    const pageNumbers = Array.from(
        { length: pages },
        (item, index) => index + 1,
    );

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand/10 bg-transparent px-4 py-3 py-4">
            <p className="mb-0 text-sm text-brand-muted">
                Showing{' '}
                <span className="font-semibold text-brand">{shown}</span> of{' '}
                <span className="font-semibold text-brand">{total}</span>{' '}
                results
            </p>
            <nav aria-label={label}>
                <ul className="mb-0 flex items-center gap-1 text-sm">
                    <li
                        className={`page-item${current === 1 ? 'pointer-events-none opacity-50' : ''}`}
                    >
                        <a
                            className="flex items-center justify-center px-3 py-1.5 text-sm text-brand-muted transition-colors hover:bg-brand-light/60"
                            href="#"
                            aria-label="Previous page"
                        >
                            <Icon name="chevron-left" size={14} />
                        </a>
                    </li>
                    {pageNumbers.map((page) => (
                        <li
                            className={`page-item${page === current ? 'bg-brand text-white' : ''}`}
                            aria-current={page === current ? 'page' : undefined}
                            key={page}
                        >
                            <a
                                className="flex items-center justify-center px-3 py-1.5 text-sm text-brand-muted transition-colors hover:bg-brand-light/60"
                                href="#"
                            >
                                {page}
                            </a>
                        </li>
                    ))}
                    <li
                        className={`page-item${current === pages ? 'pointer-events-none opacity-50' : ''}`}
                    >
                        <a
                            className="flex items-center justify-center px-3 py-1.5 text-sm text-brand-muted transition-colors hover:bg-brand-light/60"
                            href="#"
                            aria-label="Next page"
                        >
                            <Icon name="chevron-right" size={14} />
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    );
}









function ReviewsHeader() {
    return (
        <PageHeading
            title="Reviews"
            subtitle="Moderate and reply to customer feedback"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Reviews' },
            ]}
        >
            <label htmlFor="reviewsSort" className="sr-only">
                Sort reviews
            </label>
            <div className="relative">
                <select
                    className="appearance-none border border-brand/15 bg-white py-2.5 pr-10 pl-4 text-sm text-brand transition-colors outline-none focus:border-brand"
                    id="reviewsSort"
                    name="sort"
                >
                    <option value="newest">Newest first</option>
                    <option value="lowest">Lowest rating</option>
                    <option value="unanswered">Unanswered</option>
                </select>
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                    <Icon name="chevron-down" size={16} />
                </span>
            </div>
        </PageHeading>
    );
}

function RatingOverview() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="ratingOverviewTitle"
        >
            <PanelHeader
                title="Rating overview"
                subtitle="1,734 reviews"
                id="ratingOverviewTitle"
            />

            <div className="p-6">
                <div className="mb-6 flex items-center gap-4">
                    <p className="mb-0 font-display text-[2.5rem] leading-tight">
                        4.7
                    </p>
                    <div>
                        <Rating value={4.7} reviews={0} size={18} />
                        <p className="mb-0 text-sm text-brand-muted">
                            94% would recommend
                        </p>
                    </div>
                </div>

                <ul className="mb-0 grid list-none gap-2 p-0">
                    {DISTRIBUTION.map((row) => {
                        let color = 'danger';

                        if (row.stars >= 4) {
                            color = 'warning';
                        } else if (row.stars === 3) {
                            color = 'secondary';
                        }

                        return (
                            <li
                                className="flex items-center gap-2 text-sm"
                                key={row.stars}
                            >
                                <span className="w-6 shrink-0">
                                    {row.stars}★
                                </span>
                                <ProgressBar
                                    value={row.share}
                                    color={color}
                                    label={`${row.stars} star reviews`}
                                    className="h-1.5! grow [&>div]:opacity-70"
                                />
                                <span className="w-12 shrink-0 text-right text-brand-muted">
                                    {row.count}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

const SENTIMENT_OPTIONS = buildOptions(SENTIMENT_CHART);

function SentimentChart() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="sentimentChartTitle"
        >
            <PanelHeader
                title="Average rating trend"
                subtitle="Last 6 months"
                id="sentimentChartTitle"
            />

            <div className="p-6">
                <Chart
                    id="sentimentChart"
                    options={SENTIMENT_OPTIONS}
                    label="Line chart of the average review rating per month"
                />
            </div>
        </section>
    );
}

function ReviewsList() {
    const [openReplies, setOpenReplies] = useState({});

    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="reviewsListTitle"
        >
            <div className="border-b border-brand/10 bg-transparent px-4 py-3 py-4">
                <h2
                    className="mb-0 font-display text-xl text-brand"
                    id="reviewsListTitle"
                >
                    Latest reviews
                </h2>
            </div>

            <ul className="mb-0 list-none px-4">
                {REVIEWS.map((review, index) => {
                    const number = index + 1;

                    return (
                        <li
                            className={`py-4 ${index > 0 ? 'border-t border-brand/10' : ''}`}
                            key={review.name}
                        >
                            <div className="flex items-start gap-4">
                                <Avatar
                                    name={review.name}
                                    color={review.color}
                                />
                                <div className="min-w-0 grow">
                                    <div className="mb-1 flex items-start justify-between gap-2">
                                        <p className="mb-0 font-semibold">
                                            {review.name}{' '}
                                            <span className="block text-sm font-normal text-brand-muted min-[576px]:inline">
                                                on {review.product}
                                            </span>
                                        </p>
                                        <span className="shrink-0">
                                            <StatusBadge
                                                status={review.status}
                                            />
                                        </span>
                                    </div>
                                    <div className="mb-2 flex items-center gap-2">
                                        <Rating
                                            value={review.stars}
                                            reviews={0}
                                            size={14}
                                        />
                                        <span className="text-sm text-brand-muted/70">
                                            {review.date}
                                        </span>
                                    </div>
                                    <p className="mb-4">{review.text}</p>

                                    {review.reply && (
                                        <div className="mb-4 border-s-2 border-brand bg-brand-light/30 p-4 text-sm">
                                            <p className="mb-1 font-semibold">
                                                Reply from Northwind
                                            </p>
                                            <p className="mb-0">
                                                {review.reply}
                                            </p>
                                        </div>
                                    )}

                                    <div className="flex flex-wrap gap-2">
                                        {!review.reply && (
                                            <button
                                                type="button"
                                                className="inline-flex items-center justify-center gap-1 gap-2 border border-brand/15 px-3 py-1.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                                aria-expanded={Boolean(
                                                    openReplies[number],
                                                )}
                                                aria-controls={`reviewReply${number}`}
                                                onClick={() =>
                                                    setOpenReplies(
                                                        (current) => ({
                                                            ...current,
                                                            [number]:
                                                                !current[
                                                                    number
                                                                ],
                                                        }),
                                                    )
                                                }
                                            >
                                                <Icon
                                                    name="message"
                                                    size={14}
                                                />{' '}
                                                Reply
                                            </button>
                                        )}
                                        {review.status !== 'Published' && (
                                            <button
                                                type="button"
                                                className="inline-flex items-center justify-center gap-1 gap-2 border bg-success px-3 py-1.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-success/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                            >
                                                <Icon name="check" size={14} />{' '}
                                                Publish
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            className="inline-flex items-center justify-center gap-1 gap-2 border border-danger px-3 py-1.5 text-xs font-medium tracking-[0.12em] text-danger uppercase transition-colors hover:bg-danger/10 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                        >
                                            <Icon name="trash" size={14} /> Hide
                                        </button>
                                    </div>

                                    {!review.reply && (
                                        <form
                                            className={`${openReplies[number] ? 'block' : 'hidden'} mt-4`}
                                            id={`reviewReply${number}`}
                                            action="#"
                                        >
                                            <label
                                                htmlFor={`reviewReplyText${number}`}
                                                className="sr-only"
                                            >
                                                Reply to {review.name}
                                            </label>
                                            <textarea
                                                className="mb-2 w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                                id={`reviewReplyText${number}`}
                                                name="reply"
                                                rows="2"
                                                placeholder="Write a public reply..."
                                            />
                                            <button
                                                type="submit"
                                                className="inline-flex items-center justify-center gap-2 border bg-brand px-3 py-1.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                            >
                                                Send reply
                                            </button>
                                        </form>
                                    )}
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>

            <TableFooter
                shown={4}
                total={1734}
                pages={5}
                current={1}
                label="Reviews pagination"
            />
        </section>
    );
}

export default function AdminReviews() {
    useEffect(() => {
        document.title = 'Reviews | Northwind Admin';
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
                <Sidebar activeNav="reviews" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <ReviewsHeader />

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-4">
                                <RatingOverview />
                                <SentimentChart />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <ReviewsList />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
