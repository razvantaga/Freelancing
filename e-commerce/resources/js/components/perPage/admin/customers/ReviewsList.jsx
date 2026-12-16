import Icon from '@/components/UI/Icon';
import Avatar from '@/components/common/admin/Avatar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import TableFooter from '@/components/common/admin/TableFooter';
import useListFilters from '@/hooks/useListFilters';
import { REVIEWS } from '@/lib/adminData.jsx';
import { useState } from 'react';
import Rating from './Rating';

export default function ReviewsList() {
    const [openReplies, setOpenReplies] = useState({});
    // The list has no search or filter controls yet, so every review matches.
    const {
        currentPage,
        setCurrentPage,
        filteredItems: filteredReviews,
        paginatedItems: paginatedReviews,
        totalPages,
    } = useListFilters(REVIEWS, {
        initialFilters: {},
        matchesItem: () => true,
        pageSize: 4,
    });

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
                {paginatedReviews.map((review, index) => {
                    // Position in the full list keeps reply ids unique across pages.
                    const number = REVIEWS.indexOf(review) + 1;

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
                shown={paginatedReviews.length}
                total={filteredReviews.length}
                pages={totalPages}
                current={currentPage}
                onPageChange={setCurrentPage}
                label="Reviews pagination"
            />
        </section>
    );
}
