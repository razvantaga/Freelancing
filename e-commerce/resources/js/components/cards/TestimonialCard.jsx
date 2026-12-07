export default function TestimonialCard({ testimonial }) {
    return (
        <article className="flex h-full flex-col border-t border-brand/15 pt-6">
            <div
                className="flex gap-1 text-sm text-brand"
                aria-label={`${testimonial.rating} out of 5 stars`}
            >
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <span key={index}>★</span>
                ))}
            </div>

            <blockquote className="mt-5 flex-1 font-display text-xl leading-relaxed text-brand md:text-2xl">
                “{testimonial.text}”
            </blockquote>

            <div className="mt-8">
                <p className="text-sm font-medium text-brand">
                    {testimonial.name}
                </p>
                <p className="mt-1 text-xs text-brand-muted">
                    {testimonial.location}
                </p>
            </div>
        </article>
    );
}
