import { useState } from 'react';

import FormField from '@/components/common/FormField';
import Button from '@/components/UI/Button';
import Input from '@/components/UI/Input';
import { demoReviews, initialReviewForm, productTabs } from '@/lib/data';
import Rating from './Rating';

export default function ProductTabs({ product }) {
    const [activeTab, setActiveTab] = useState('description');
    const [reviewForm, setReviewForm] = useState(initialReviewForm);
    const [reviewMessage, setReviewMessage] = useState('');

    const submitReview = (event) => {
        event.preventDefault();

        setReviewMessage(
            'Thank you! Review submission will be available when customer reviews are connected.',
        );

        setReviewForm(initialReviewForm);
    };

    return (
        <section id="productTabs" className="mt-20 scroll-mt-8">
            <div
                role="tablist"
                aria-label="Product information"
                className="flex flex-wrap gap-6 border-b border-brand/15"
            >
                {productTabs.map((tab) => (
                    <Button
                        key={tab.id}
                        type="button"
                        role="tab"
                        id={`tab-${tab.id}`}
                        aria-selected={activeTab === tab.id}
                        aria-controls={`panel-${tab.id}`}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative pb-4 text-sm transition-colors ${
                            activeTab === tab.id
                                ? 'font-medium text-brand'
                                : 'text-brand-muted hover:text-brand'
                        }`}
                    >
                        {tab.id === 'reviews'
                            ? `${tab.label} (${product.reviews || 0})`
                            : tab.label}

                        {activeTab === tab.id && (
                            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-brand" />
                        )}
                    </Button>
                ))}
            </div>

            <div
                id={`panel-${activeTab}`}
                role="tabpanel"
                aria-labelledby={`tab-${activeTab}`}
                className="pt-8"
            >
                {activeTab === 'description' && (
                    <div className="max-w-3xl space-y-5 text-sm leading-8 text-brand-muted">
                        {(
                            product.descriptionDetails || [product.description]
                        ).map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}

                        {product.features?.length > 0 && (
                            <ul className="list-disc space-y-2 pl-5">
                                {product.features.map((feature) => (
                                    <li key={feature}>{feature}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}

                {activeTab === 'specifications' && (
                    <div className="max-w-3xl divide-y divide-brand/10">
                        {[
                            ['SKU', product.sku || 'Not specified'],
                            ['Material', product.material || 'Not specified'],
                            ['Fit', product.fit || 'Not specified'],
                            ['Care', product.care || 'Not specified'],
                            ['Origin', product.origin || 'Not specified'],
                        ].map(([label, value]) => (
                            <div
                                key={label}
                                className="grid grid-cols-3 gap-4 py-4 text-sm"
                            >
                                <dt className="text-brand-muted">{label}</dt>
                                <dd className="col-span-2 text-brand">
                                    {value}
                                </dd>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'reviews' && (
                    <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
                        <div className="h-fit border border-brand/10 bg-white p-6">
                            <p className="font-display text-5xl text-brand">
                                {product.rating || '—'}
                            </p>

                            <div className="mt-3">
                                <Rating
                                    rating={product.rating || 0}
                                    reviews={product.reviews || 0}
                                />
                            </div>

                            <p className="mt-3 text-xs leading-6 text-brand-muted">
                                Based on customer reviews.
                            </p>
                        </div>

                        <div>
                            <div className="space-y-6">
                                {demoReviews.map((review) => (
                                    <article
                                        key={review.id}
                                        className="border-b border-brand/10 pb-6"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <Rating
                                                rating={review.rating}
                                                reviews={0}
                                            />
                                            <span className="text-xs text-brand-muted">
                                                {review.date}
                                            </span>
                                        </div>

                                        <h3 className="mt-3 font-medium text-brand">
                                            {review.title}
                                        </h3>

                                        <p className="mt-2 text-sm leading-7 text-brand-muted">
                                            {review.text}
                                        </p>

                                        <p className="mt-3 text-xs text-brand-muted">
                                            {review.name} · Verified buyer
                                        </p>
                                    </article>
                                ))}
                            </div>

                            <div className="mt-10">
                                <h3 className="font-display text-2xl text-brand">
                                    Write a review
                                </h3>

                                <p className="mt-2 text-sm leading-7 text-brand-muted">
                                    Share your experience with this product.
                                </p>

                                <form
                                    onSubmit={submitReview}
                                    className="mt-6 grid gap-5 sm:grid-cols-2"
                                >
                                    <FormField
                                        id="reviewName"
                                        label="Name"
                                        labelClassName="block text-sm text-brand"
                                    >
                                        <Input
                                            id="reviewName"
                                            required
                                            value={reviewForm.name}
                                            onChange={(event) =>
                                                setReviewForm((current) => ({
                                                    ...current,
                                                    name: event.target.value,
                                                }))
                                            }
                                            className="mt-2 w-full border border-brand/15 bg-white px-4 py-3 outline-none focus:border-brand"
                                        />
                                    </FormField>

                                    <FormField
                                        id="reviewRating"
                                        label="Rating"
                                        labelClassName="block text-sm text-brand"
                                    >
                                        <select
                                            id="reviewRating"
                                            required
                                            value={reviewForm.rating}
                                            onChange={(event) =>
                                                setReviewForm((current) => ({
                                                    ...current,
                                                    rating: event.target.value,
                                                }))
                                            }
                                            className="mt-2 w-full border border-brand/15 bg-white px-4 py-3 outline-none focus:border-brand"
                                        >
                                            <option value="">
                                                Choose a rating
                                            </option>
                                            {[5, 4, 3, 2, 1].map((rating) => (
                                                <option
                                                    key={rating}
                                                    value={rating}
                                                >
                                                    {rating} stars
                                                </option>
                                            ))}
                                        </select>
                                    </FormField>

                                    <FormField
                                        id="reviewText"
                                        label="Your review"
                                        className="sm:col-span-2"
                                        labelClassName="block text-sm text-brand"
                                    >
                                        <textarea
                                            id="reviewText"
                                            required
                                            minLength={10}
                                            rows={4}
                                            value={reviewForm.text}
                                            onChange={(event) =>
                                                setReviewForm((current) => ({
                                                    ...current,
                                                    text: event.target.value,
                                                }))
                                            }
                                            className="mt-2 w-full resize-y border border-brand/15 bg-white px-4 py-3 outline-none focus:border-brand"
                                        />
                                    </FormField>

                                    <div className="sm:col-span-2">
                                        <Button
                                            type="submit"
                                            className="bg-brand px-6 py-3 text-sm text-white hover:bg-brand/90"
                                        >
                                            Submit review
                                        </Button>

                                        {reviewMessage && (
                                            <p
                                                role="status"
                                                className="mt-3 text-sm text-brand-muted"
                                            >
                                                {reviewMessage}
                                            </p>
                                        )}
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
