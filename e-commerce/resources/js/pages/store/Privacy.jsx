// devide into components: TableOfContents, LegalSection, ContactInformation

import Breadcrumb from '@/components/common/Breadcrumb';
import PageHeader from '@/components/common/PageHeader';
import ContactNotice from '@/components/perPage/legal/ContactNotice';
import LegalSection from '@/components/perPage/legal/LegalSection';
import TableOfContents from '@/components/perPage/legal/TableOfContents';
import StoreLayout from '@/layouts/StoreLayout';
import { privacySections as sections } from '@/lib/data';

export default function Privacy() {
    return (
        <StoreLayout activePage="privacy">
            <main>
                <PageHeader
                    className="border-b border-brand/10 bg-brand-background"
                    containerClassName="mx-auto max-w-7xl px-5 pt-10 pb-12 md:px-8 md:pt-14 md:pb-16"
                    headingClassName="max-w-3xl"
                    eyebrow="Your privacy matters"
                    eyebrowClassName="mb-4 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase"
                    title="Privacy Policy"
                    titleClassName="font-display text-4xl leading-tight tracking-tight text-brand md:text-5xl lg:text-6xl"
                    description="This policy explains what information we collect, how we use it and the choices you have."
                    descriptionClassName="mt-5 max-w-xl text-base leading-7 text-brand-muted md:text-lg"
                >
                    <Breadcrumb
                        page="Privacy Policy"
                        className="mb-8"
                        listClassName="flex items-center text-sm text-brand-muted"
                    />
                </PageHeader>

                <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
                    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-20">
                        <div className="order-2 lg:order-1">
                            <div className="mb-8 border-b border-brand/10 pb-6">
                                <p className="text-xs text-brand-muted">
                                    Last updated: December 3, 2026
                                </p>

                                <p className="mt-4 text-sm leading-7 text-brand-muted md:text-base">
                                    We believe your personal information
                                    deserves the same care and attention as the
                                    products we create.
                                </p>
                            </div>

                            {sections.map((section) => (
                                <LegalSection
                                    key={section.id}
                                    section={section}
                                />
                            ))}

                            <ContactNotice />
                        </div>

                        <TableOfContents sections={sections} />
                    </div>
                </div>
            </main>
        </StoreLayout>
    );
}
