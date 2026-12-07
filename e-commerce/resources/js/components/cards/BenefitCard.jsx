export default function BenefitItem({ benefit }) {
    return (
        <div className="border-t border-brand/15 pt-6">
            <span className="text-xs tracking-widest text-brand-muted">
                {benefit.number}
            </span>

            <h3 className="mt-5 font-display text-2xl text-brand">
                {benefit.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-brand-muted">
                {benefit.description}
            </p>
        </div>
    );
}
