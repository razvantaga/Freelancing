import FormField from '@/components/common/FormField';
import SectionHeading from '@/components/common/SectionHeading';
import Input from '@/components/UI/Input';
import { Link } from '@inertiajs/react';

export default function ContactSection({ formData, onChange }) {
    return (
        <section className="mb-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <SectionHeading
                    className="mb-5"
                    number="1"
                    title="Contact"
                    titleClassName="font-display text-xl text-brand sm:text-2xl"
                />

                <Link
                    href="/login"
                    className="text-xs text-brand-muted underline underline-offset-4 hover:text-brand"
                >
                    Already have an account? Log in
                </Link>
            </div>

            <div className="space-y-5">
                <FormField
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={onChange}
                    autoComplete="email"
                    placeholder="your@email.com"
                    required
                />

                <label className="flex cursor-pointer items-center gap-3 text-sm text-brand-muted">
                    <Input
                        type="checkbox"
                        name="newsletter"
                        checked={formData.newsletter}
                        onChange={onChange}
                        className="h-4 w-4 accent-brand"
                    />
                    Email me with news and offers
                </label>
            </div>
        </section>
    );
}
