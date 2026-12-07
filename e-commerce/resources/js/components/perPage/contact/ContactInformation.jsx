import ContactInfoCard from './ContactInfoCard';

export default function ContactInformation({ contactItems }) {
    return (
        <section>
            <div className="mb-7">
                <p className="mb-2 text-[10px] tracking-[0.18em] text-brand-muted uppercase">
                    Get in touch
                </p>

                <h2 className="font-display text-2xl text-brand sm:text-3xl">
                    We're here to help
                </h2>

                <p className="mt-3 max-w-md text-sm leading-6 text-brand-muted">
                    Whether you have a question about an order, a product or
                    simply want to say hello, we'd be happy to hear from you.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {contactItems.map((item) => (
                    <ContactInfoCard key={item.title} item={item} />
                ))}
            </div>
        </section>
    );
}
