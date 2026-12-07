// devide into components: TermsSection, ContactNotice, PageHeader, Breadcrumb

import { Link } from '@inertiajs/react';

import Breadcrumb from '@/components/common/Breadcrumb';
import PageHeader from '@/components/common/PageHeader';
import ContactNotice from '@/components/perPage/legal/ContactNotice';
import TermsSection from '@/components/perPage/legal/TermsSection';
import StoreLayout from '@/layouts/StoreLayout';
import { termsSections } from '@/lib/data';

export default function Terms() {
    return (
        <StoreLayout activePage="terms">
            <main>
                <PageHeader
                    className="border-b border-brand/10 bg-brand-background"
                    containerClassName="mx-auto max-w-7xl px-5 pt-10 pb-12 md:px-8 md:pt-14 md:pb-16"
                    headingClassName="max-w-3xl"
                    eyebrow="Legal information"
                    eyebrowClassName="mb-4 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase"
                    title="Terms & Conditions"
                    titleClassName="font-display text-4xl leading-tight tracking-tight text-brand md:text-5xl lg:text-6xl"
                    description="Please take a moment to read the terms that apply when using our store and placing an order."
                    descriptionClassName="mt-5 max-w-xl text-base leading-7 text-brand-muted md:text-lg"
                >
                    <Breadcrumb
                        page="Terms & Conditions"
                        className="mb-8"
                        listClassName="flex items-center text-sm text-brand-muted"
                    />
                </PageHeader>

                <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
                    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-20">
                        <div className="order-2 lg:order-1">
                            <div className="mb-8 border-b border-brand/10 pb-6">
                                <p className="text-xs text-brand-muted">
                                    Last updated: November 1, 2026
                                </p>

                                <p className="mt-4 text-sm leading-7 text-brand-muted md:text-base">
                                    These terms explain how orders are placed,
                                    how personalized products are handled and
                                    what rights and responsibilities apply when
                                    shopping with Northwind.
                                </p>
                            </div>

                            {termsSections.map((section) => (
                                <TermsSection
                                    key={section.number}
                                    section={section}
                                />
                            ))}

                            <ContactNotice />
                        </div>

                        <aside className="order-1 lg:order-2">
                            <div className="lg:sticky lg:top-8">
                                <p className="mb-5 text-xs font-medium tracking-[0.18em] text-brand-muted uppercase">
                                    On this page
                                </p>

                                <nav aria-label="Terms sections">
                                    <ul className="space-y-3">
                                        {termsSections.map((section) => (
                                            <li key={section.number}>
                                                <a
                                                    href={`#section-${section.number}`}
                                                    className="group flex items-start gap-3 text-sm text-brand-muted transition-colors hover:text-brand"
                                                >
                                                    <span className="text-xs text-brand-muted/60">
                                                        {section.number}
                                                    </span>

                                                    <span>{section.title}</span>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>

                                <div className="mt-8 border-t border-brand/10 pt-6">
                                    <Link
                                        href="/privacy-policy"
                                        className="flex items-center justify-between text-sm text-brand transition-opacity hover:opacity-60"
                                    >
                                        Privacy Policy
                                        <span aria-hidden="true">↗</span>
                                    </Link>

                                    <Link
                                        href="/faq"
                                        className="mt-4 flex items-center justify-between text-sm text-brand transition-opacity hover:opacity-60"
                                    >
                                        Shipping & Returns
                                        <span aria-hidden="true">↗</span>
                                    </Link>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
        </StoreLayout>
    );
}
