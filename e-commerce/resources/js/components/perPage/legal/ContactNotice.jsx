import { Link } from '@inertiajs/react';

export default function ContactNotice() {
    return (
        <div className="mt-10 bg-brand-light/60 p-7 md:p-10">
            <p className="mb-3 text-xs font-medium tracking-[0.18em] text-brand-muted uppercase">
                Need some help?
            </p>

            <h2 className="font-display text-2xl text-brand md:text-3xl">
                Have a question about our terms?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-brand-muted">
                If anything is unclear or you need more information about an
                order, our team will be happy to help.
            </p>

            <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-3 border-b border-brand pb-2 text-sm font-medium text-brand transition-opacity hover:opacity-60"
            >
                Contact our team
                <span aria-hidden="true">→</span>
            </Link>
        </div>
    );
}
