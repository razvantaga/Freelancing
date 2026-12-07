import { Link } from '@inertiajs/react';
import { useState } from 'react';

import FormField from '@/components/common/FormField';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import Input from '@/components/UI/Input';
import {
    contactFieldClass,
    contactSubjects,
    initialContactFormData,
} from '@/lib/data';

export default function ContactForm() {
    const [formData, setFormData] = useState(initialContactFormData);

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: type === 'checkbox' ? checked : value,
        }));

        setSubmitted(false);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        setSubmitted(true);

        setFormData(initialContactFormData);
    };

    return (
        <section className="bg-white p-6 sm:p-8 lg:p-10">
            <div className="mb-8">
                <p className="mb-2 text-[10px] tracking-[0.18em] text-brand-muted uppercase">
                    Send us a message
                </p>

                <h2 className="font-display text-2xl text-brand sm:text-3xl">
                    How can we help?
                </h2>

                <p className="mt-3 text-sm leading-6 text-brand-muted">
                    Questions about an order, sizing or a product? Fill in the
                    form below and we'll get back to you.
                </p>
            </div>

            {submitted && (
                <div
                    role="status"
                    className="mb-6 flex items-start gap-3 border border-green-800/15 bg-green-50 p-4 text-sm text-green-900"
                >
                    <Icon name="check" size={18} />
                    <p>
                        Your message has been validated. Actual delivery will be
                        available once the form is connected to Laravel.
                    </p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                        label="Name"
                        id="contactName"
                        required
                        showRequiredIndicator
                    >
                        <Input
                            id="contactName"
                            name="name"
                            type="text"
                            autoComplete="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            className={contactFieldClass}
                            required
                        />
                    </FormField>

                    <FormField
                        label="Email"
                        id="contactEmail"
                        required
                        showRequiredIndicator
                    >
                        <Input
                            id="contactEmail"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            className={contactFieldClass}
                            required
                        />
                    </FormField>

                    <FormField
                        label="Subject"
                        id="contactSubject"
                        required
                        showRequiredIndicator
                    >
                        <select
                            id="contactSubject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className={`${contactFieldClass} appearance-none`}
                            required
                        >
                            <option value="" disabled>
                                Choose a topic
                            </option>

                            {contactSubjects.map((subject) => (
                                <option
                                    key={subject.value}
                                    value={subject.value}
                                >
                                    {subject.label}
                                </option>
                            ))}
                        </select>
                    </FormField>

                    <FormField label="Order number" id="contactOrder">
                        <Input
                            id="contactOrder"
                            name="order_number"
                            type="text"
                            value={formData.order_number}
                            onChange={handleChange}
                            placeholder="NW-000000"
                            className={contactFieldClass}
                        />
                    </FormField>
                </div>

                <FormField
                    label="Message"
                    id="contactMessage"
                    required
                    showRequiredIndicator
                >
                    <textarea
                        id="contactMessage"
                        name="message"
                        rows={6}
                        minLength={10}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us how we can help..."
                        className={`${contactFieldClass} resize-y`}
                        required
                    />
                </FormField>

                <div className="flex items-start gap-3">
                    <Input
                        id="contactConsent"
                        name="consent"
                        type="checkbox"
                        checked={formData.consent}
                        onChange={handleChange}
                        required
                        className="mt-1 h-4 w-4 accent-brand"
                    />

                    <label
                        htmlFor="contactConsent"
                        className="text-xs leading-5 text-brand-muted"
                    >
                        I agree that my data is used to answer this request, as
                        described in the{' '}
                        <Link
                            href="/privacy-policy"
                            className="text-brand underline underline-offset-2 hover:text-brand-muted"
                        >
                            Privacy Policy
                        </Link>
                        .
                    </label>
                </div>

                <Button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-3 bg-brand px-8 py-4 text-xs tracking-[0.15em] text-white uppercase transition-colors hover:bg-brand/85 sm:w-auto"
                >
                    Send message
                    <Icon name="arrow" size={16} />
                </Button>

                <p className="text-xs text-brand-muted">
                    Fields marked with * are required.
                </p>
            </form>
        </section>
    );
}
