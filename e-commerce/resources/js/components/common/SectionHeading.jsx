export default function SectionHeading({
    eyebrow,
    title,
    description,
    centered = false,
    number,
    children,
    className = '',
    titleClassName = 'font-display text-3xl leading-tight tracking-tight text-brand sm:text-4xl md:text-5xl',
}) {
    return (
        <div
            className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
        >
            {eyebrow && (
                <p className="mb-4 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase">
                    {eyebrow}
                </p>
            )}

            {number !== undefined ? (
                <div className="mb-2 flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs text-white">
                        {number}
                    </span>
                    <h2 className={titleClassName}>{title}</h2>
                </div>
            ) : (
                <h2 className={titleClassName}>{title}</h2>
            )}

            {children}

            {description && (
                <p className="mt-5 text-sm leading-7 text-brand-muted md:text-base">
                    {description}
                </p>
            )}
        </div>
    );
}
