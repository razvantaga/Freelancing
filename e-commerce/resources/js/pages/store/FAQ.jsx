// devide into components: FAQItem, FAQGroup, ContactSupport

import { Link } from '@inertiajs/react';
import { useState } from 'react';

import Breadcrumb from '@/components/common/Breadcrumb';
import PageHeader from '@/components/common/PageHeader';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import StoreLayout from '@/layouts/StoreLayout';
import { faqGroups } from '@/lib/data';

function FAQItem({ item, isOpen, onToggle, id }) {
    const answerId = `${id}-answer`;

    return (
        <div className="border-b border-brand/10">
            <h3>
                <Button
                    type="button"
                    onClick={onToggle}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                    <span className="font-display text-base text-brand transition-colors hover:text-brand-muted sm:text-lg">
                        {item.question}
                    </span>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand/15 text-brand transition-colors">
                        <Icon name={isOpen ? 'minus' : 'plus'} size={16} />
                    </span>
                </Button>
            </h3>

            <div id={answerId} hidden={!isOpen} className="pr-10 pb-6">
                <p className="max-w-2xl text-sm leading-7 text-brand-muted">
                    {item.answer}
                </p>
            </div>
        </div>
    );
}

function FAQGroup({ group, openItem, onToggle }) {
    return (
        <section
            aria-labelledby={`faq-group-${group.id}`}
            className="mb-12 last:mb-0"
        >
            <div className="mb-2 flex items-center gap-3">
                <span className="h-px w-6 bg-brand/40" />

                <h2
                    id={`faq-group-${group.id}`}
                    className="font-display text-2xl text-brand"
                >
                    {group.title}
                </h2>
            </div>

            <div>
                {group.items.map((item, index) => {
                    const itemId = `${group.id}-${index}`;
                    const isOpen = openItem === itemId;

                    return (
                        <FAQItem
                            key={itemId}
                            id={`faq-${itemId}`}
                            item={item}
                            isOpen={isOpen}
                            onToggle={() => onToggle(isOpen ? null : itemId)}
                        />
                    );
                })}
            </div>
        </section>
    );
}

function ContactSupport() {
    return (
        <aside className="bg-brand p-7 text-white sm:p-9 lg:sticky lg:top-8">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                <Icon name="message" size={22} />
            </div>

            <p className="mb-3 text-[10px] tracking-[0.18em] text-white/60 uppercase">
                Personal assistance
            </p>

            <h2 className="font-display text-2xl leading-snug sm:text-3xl">
                Still need help?
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/70">
                Can't find the answer you're looking for? Our support team is
                here to help and usually responds within 24 hours, Monday to
                Friday.
            </p>

            <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 bg-white px-6 py-4 text-xs tracking-[0.14em] text-brand uppercase transition-colors hover:bg-brand-light"
            >
                Contact us
                <Icon name="arrow" size={16} />
            </Link>

            <div className="mt-9 border-t border-white/15 pt-6">
                <p className="text-xs text-white/60">Prefer email?</p>

                <a
                    href="mailto:hello@example.com"
                    className="mt-2 inline-block text-sm text-white underline underline-offset-4 transition-colors hover:text-white/70"
                >
                    hello@example.com
                </a>
            </div>
        </aside>
    );
}

export default function FAQ() {
    const [openItem, setOpenItem] = useState(null);

    return (
        <StoreLayout
            activePage="faq"
            className="min-h-screen bg-brand-background text-brand"
        >
            <main className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
                <Breadcrumb
                    page="FAQ"
                    className="mb-8"
                    listClassName="flex items-center text-xs text-brand-muted"
                />

                <PageHeader
                    className="mb-12 border-b border-brand/10 pb-10 lg:mb-16"
                    eyebrow="Here to make things easier"
                    eyebrowClassName="mb-4 text-[10px] tracking-[0.2em] text-brand-muted uppercase"
                    title="Frequently asked questions"
                    titleClassName="font-display text-4xl leading-tight text-brand sm:text-5xl lg:text-6xl"
                    description="Quick answers about orders, shipping, returns and payment. Everything you need to know before and after your purchase."
                    descriptionClassName="mt-4 max-w-xl text-sm leading-7 text-brand-muted sm:text-base"
                />

                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
                    <div>
                        {faqGroups.map((group) => (
                            <FAQGroup
                                key={group.id}
                                group={group}
                                openItem={openItem}
                                onToggle={setOpenItem}
                            />
                        ))}
                    </div>

                    <ContactSupport />
                </div>
            </main>
        </StoreLayout>
    );
}
