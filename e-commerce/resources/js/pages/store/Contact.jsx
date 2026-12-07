// devide into components: ContactInfoCard, ContactInformation, FormField, ContactForm, StoreLocation

import Breadcrumb from '@/components/common/Breadcrumb';
import PageHeader from '@/components/common/PageHeader';
import ContactForm from '@/components/perPage/contact/ContactForm';
import ContactInformation from '@/components/perPage/contact/ContactInformation';
import StoreLocation from '@/components/perPage/contact/StoreLocation';
import StoreLayout from '@/layouts/StoreLayout';
import { contactItems } from '@/lib/data';

export default function Contact() {
    return (
        <StoreLayout
            activePage="contact"
            className="min-h-screen bg-brand-background text-brand"
        >
            <main className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
                <Breadcrumb page="Contact" />

                <PageHeader
                    eyebrow="Get in touch"
                    title="Contact us"
                    description="Have questions or feedback? We'd love to hear from you."
                />

                <div className="grid grid-cols-1 items-start gap-10 pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
                    <ContactInformation contactItems={contactItems} />

                    <ContactForm />
                </div>

                <StoreLocation />
            </main>
        </StoreLayout>
    );
}
