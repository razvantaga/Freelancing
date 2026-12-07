import StatCard from '@/components/cards/StatCard';
import TeamCard from '@/components/cards/TeamCard';
import ValueCard from '@/components/cards/ValueCard';
import ArrowIcon from '@/components/common/ArrowIcon';
import Breadcrumb from '@/components/common/Breadcrumb';
import PageHeader from '@/components/common/PageHeader';
import SectionHeading from '@/components/common/SectionHeading';
import PrimaryButton from '@/components/UI/PrimaryButton';
import StoreLayout from '@/layouts/StoreLayout';
import { stats, team, values } from '@/lib/data';
import { Link } from '@inertiajs/react';

export default function Aboutpage() {
    return (
        <StoreLayout className="min-h-screen bg-brand-background">
            <main>
                {/* Intro */}
                <section className="px-5 pt-8 pb-16 md:px-8 md:pb-24 lg:px-12 lg:pt-12">
                    <div className="mx-auto max-w-[1440px]">
                        <Breadcrumb page="About us" />

                        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                            <PageHeader
                                as="div"
                                className="max-w-xl"
                                eyebrow="A little about us"
                                eyebrowClassName="mb-5 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase"
                                title={
                                    <>
                                        Fewer things.
                                        <br />
                                        More{' '}
                                        <span className="italic">meaning.</span>
                                    </>
                                }
                                titleClassName="font-display text-5xl leading-[1.08] tracking-tight text-brand sm:text-6xl md:text-7xl"
                                description="We started with a simple idea: everyday products should feel a little more personal. We create thoughtfully designed pieces that let you express yourself and make meaningful moments last."
                                descriptionClassName="mt-7 text-sm leading-8 text-brand-muted md:text-base"
                            />

                            <div className="aspect-[4/3] overflow-hidden bg-brand-light">
                                <img
                                    src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1400"
                                    alt="Our creative studio and products"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Our story */}
                <section className="bg-white px-5 py-16 md:px-8 md:py-24 lg:px-12">
                    <div className="mx-auto max-w-[1440px]">
                        <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
                            <div>
                                <p className="mb-5 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase">
                                    Our journey
                                </p>

                                <h2 className="max-w-lg font-display text-3xl leading-tight text-brand sm:text-4xl md:text-5xl">
                                    From a small idea to something worth
                                    sharing.
                                </h2>
                            </div>

                            <div className="space-y-5 text-sm leading-8 text-brand-muted md:text-base">
                                <p>
                                    What began as a small creative project has
                                    grown into a place where ideas become
                                    personal products. We wanted to create
                                    something different: products that are not
                                    just useful, but also carry a story.
                                </p>

                                <p>
                                    Today, we continue to explore new ideas,
                                    materials and ways to personalize everyday
                                    objects. Our focus remains the same:
                                    thoughtful design, attention to detail and
                                    the freedom to make something your own.
                                </p>
                            </div>
                        </div>

                        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-5 md:mt-20 md:grid-cols-4 md:gap-8">
                            {stats.map((stat) => (
                                <StatCard key={stat.label} stat={stat} />
                            ))}
                        </dl>
                    </div>
                </section>

                {/* Values */}
                <section className="px-5 py-16 md:px-8 md:py-24 lg:px-12">
                    <div className="mx-auto max-w-[1440px]">
                        <div className="mb-12">
                            <SectionHeading
                                eyebrow="What matters to us"
                                title="The values behind everything we make."
                                description="Our approach is simple. We want to create products that feel thoughtful, personal and worth keeping."
                            />
                        </div>

                        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
                            {values.map((value) => (
                                <ValueCard key={value.number} value={value} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Team */}
                <section className="bg-brand-light px-5 py-16 md:px-8 md:py-24 lg:px-12">
                    <div className="mx-auto max-w-[1440px]">
                        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                            <SectionHeading
                                eyebrow="The people behind it"
                                title="A small team with big ideas."
                                description="Meet the people who bring our ideas to life, from the first sketch to the finished product."
                            />

                            <Link
                                href="/contact"
                                className="inline-flex shrink-0 items-center gap-3 border-b border-brand/40 pb-2 text-sm text-brand transition-colors hover:border-brand"
                            >
                                Get in touch
                                <ArrowIcon />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-6">
                            {team.map((member) => (
                                <TeamCard key={member.id} member={member} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Closing section */}
                <section className="px-5 py-20 md:px-8 md:py-28 lg:px-12">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="mb-5 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase">
                            Make it personal
                        </p>

                        <h2 className="font-display text-4xl leading-tight tracking-tight text-brand sm:text-5xl md:text-6xl">
                            Your story deserves something special.
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-brand-muted md:text-base">
                            Explore our collection and create something that is
                            uniquely yours.
                        </p>

                        <PrimaryButton href="/shop" className="mt-9">
                            Explore products
                        </PrimaryButton>
                    </div>
                </section>
            </main>
        </StoreLayout>
    );
}
