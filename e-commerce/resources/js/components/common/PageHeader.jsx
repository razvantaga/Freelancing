export default function PageHeader({
    as: Element = 'section',
    id,
    ariaLabelledby,
    titleId,
    eyebrow,
    title,
    description,
    aside,
    children,
    footer,
    className = 'border-b border-brand/10 pb-8',
    containerClassName = '',
    headingClassName = '',
    eyebrowClassName = 'mb-3 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase',
    titleClassName = 'font-display text-4xl tracking-tight text-brand sm:text-5xl',
    descriptionClassName = 'mt-3 text-sm leading-7 text-brand-muted',
}) {
    return (
        <Element id={id} aria-labelledby={ariaLabelledby} className={className}>
            <div className={containerClassName}>
                {children}

                {eyebrow && <p className={eyebrowClassName}>{eyebrow}</p>}

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div className={headingClassName}>
                        <h1 id={titleId} className={titleClassName}>
                            {title}
                        </h1>

                        {description && (
                            <p className={descriptionClassName}>
                                {description}
                            </p>
                        )}
                    </div>

                    {aside && (
                        <div className="flex items-center gap-2 text-sm text-brand-muted">
                            {aside}
                        </div>
                    )}
                </div>

                {footer}
            </div>
        </Element>
    );
}
