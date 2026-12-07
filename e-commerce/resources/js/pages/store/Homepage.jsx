import BenefitItem from '@/components/cards/BenefitCard';
import CategoryCard from '@/components/cards/CategoryCard';
import ProductCard from '@/components/cards/ProductCard';
import TestimonialCard from '@/components/cards/TestimonialCard';
import ArrowIcon from '@/components/common/ArrowIcon';
import SectionHeading from '@/components/common/SectionHeading';
import PrimaryButton from '@/components/UI/PrimaryButton';
import StoreLayout from '@/layouts/StoreLayout';
import { benefits, categories, products, testimonials } from '@/lib/data';
import { Link } from '@inertiajs/react';

export default function Homepage() {
    return (
        <StoreLayout className="min-h-screen bg-brand-background">
            <main>
                {/* Hero */}
                <section className="px-5 pt-8 pb-16 md:px-8 md:pb-24 lg:px-12 lg:pt-12">
                    <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
                        <div className="max-w-xl py-6 lg:py-12">
                            <p className="mb-6 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase">
                                Thoughtful things, made personal
                            </p>

                            <h1 className="font-display text-5xl leading-[1.08] tracking-tight text-brand sm:text-6xl lg:text-7xl">
                                Make it yours.
                                <br />
                                Make it{' '}
                                <span className="italic">meaningful.</span>
                            </h1>

                            <p className="mt-7 max-w-md text-sm leading-7 text-brand-muted md:text-base">
                                Discover thoughtfully designed products you can
                                personalize. Create something unique for
                                yourself or someone you love.
                            </p>

                            <div className="mt-9 flex flex-wrap items-center gap-5">
                                <PrimaryButton href="/shop" size="compact">
                                    Explore collection
                                </PrimaryButton>

                                <Link
                                    href="/about"
                                    className="inline-flex items-center gap-2 border-b border-brand/40 pb-1 text-sm text-brand transition-colors hover:border-brand"
                                >
                                    Our story
                                </Link>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="aspect-[4/5] overflow-hidden bg-brand-light md:aspect-[5/4] lg:aspect-[4/5]">
                                <img
                                    src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1400"
                                    alt="Thoughtfully arranged lifestyle products"
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            <div className="absolute -bottom-5 left-5 max-w-[220px] bg-white p-5 shadow-sm md:bottom-8 md:-left-8 md:p-7">
                                <p className="font-display text-xl leading-snug text-brand">
                                    A little more personal. A little more you.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Categories */}
                <section className="py-16 md:py-24">
                    <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
                        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
                            <SectionHeading
                                eyebrow="Find your something"
                                title="Made for every kind of moment."
                                description="Explore our collections and find the perfect starting point for something personal."
                            />

                            <Link
                                href="/shop"
                                className="inline-flex shrink-0 items-center gap-3 border-b border-brand/40 pb-2 text-sm text-brand hover:border-brand"
                            >
                                View all collections
                                <ArrowIcon />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
                            {categories.map((category) => (
                                <CategoryCard
                                    key={category.id}
                                    category={category}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Featured products */}
                <section className="bg-white py-16 md:py-24">
                    <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
                        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
                            <SectionHeading
                                eyebrow="A few favourites"
                                title="Loved for a reason."
                                description="Discover pieces that make thoughtful gifts and everyday favourites."
                            />

                            <Link
                                href="/shop"
                                className="inline-flex shrink-0 items-center gap-3 border-b border-brand/40 pb-2 text-sm text-brand hover:border-brand"
                            >
                                Shop all products
                                <ArrowIcon />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Editorial / Brand story */}
                <section className="py-16 md:py-24">
                    <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 md:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
                        <div className="order-2 lg:order-1">
                            <div className="aspect-[5/4] overflow-hidden bg-brand-light">
                                <img
                                    src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200"
                                    alt="Creative process and personal details"
                                    loading="lazy"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>

                        <div className="order-1 max-w-xl lg:order-2">
                            <p className="mb-5 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase">
                                More than just a product
                            </p>

                            <h2 className="font-display text-4xl leading-tight tracking-tight text-brand md:text-5xl">
                                The best things are the ones that mean
                                something.
                            </h2>

                            <p className="mt-7 text-sm leading-8 text-brand-muted md:text-base">
                                We believe the smallest details can make the
                                biggest difference. A name, a date, a message or
                                an idea can turn an everyday object into
                                something worth keeping.
                            </p>

                            <p className="mt-4 text-sm leading-8 text-brand-muted md:text-base">
                                That's why we make room for your creativity.
                                Choose a product, add your personal touch and
                                create something that tells your story.
                            </p>

                            <Link
                                href="/about"
                                className="mt-8 inline-flex items-center gap-3 border-b border-brand/40 pb-2 text-sm text-brand transition-colors hover:border-brand"
                            >
                                Discover our story
                                <ArrowIcon />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Benefits */}
                <section className="bg-brand-light py-16 md:py-24">
                    <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
                        <div className="mb-12 max-w-2xl">
                            <SectionHeading
                                eyebrow="The little things matter"
                                title="A thoughtful experience, from start to finish."
                                description="We want every part of your experience to feel as special as the product you create."
                            />
                        </div>

                        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
                            {benefits.map((benefit) => (
                                <BenefitItem
                                    key={benefit.number}
                                    benefit={benefit}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="bg-white py-16 md:py-24">
                    <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
                        <div className="mb-12">
                            <SectionHeading
                                eyebrow="Kind words"
                                title="Made personal. Loved personally."
                                description="A few words from people who found something special with us."
                                centered
                            />
                        </div>

                        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
                            {testimonials.map((testimonial) => (
                                <TestimonialCard
                                    key={testimonial.id}
                                    testimonial={testimonial}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="bg-brand-background px-5 py-20 md:px-8 md:py-28 lg:px-12">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="mb-5 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase">
                            Your idea, your story
                        </p>

                        <h2 className="font-display text-4xl leading-tight tracking-tight text-brand sm:text-5xl md:text-6xl">
                            Something special starts with you.
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-brand-muted md:text-base">
                            Find a piece you love, make it your own and give
                            something that will be remembered.
                        </p>

                        <PrimaryButton href="/shop" className="mt-9">
                            Find your favourite
                        </PrimaryButton>
                    </div>
                </section>
            </main>
        </StoreLayout>
    );
}
