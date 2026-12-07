export default function ValueCard({ value }) {
    return (
        <article className="border-t border-brand/20 pt-6">
            <span className="text-xs tracking-widest text-brand-muted">
                {value.number}
            </span>

            <h3 className="mt-6 font-display text-2xl text-brand">
                {value.title}
            </h3>

            <p className="mt-4 text-sm leading-7 text-brand-muted">
                {value.text}
            </p>
        </article>
    );
}
