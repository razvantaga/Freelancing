export default function PageHeading({
    title,
    subtitle = '',
    crumbs = [],
    children,
    subtitleClassName = 'mt-1 mb-0 text-sm text-brand-muted',
}) {
    return (
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
                {crumbs.length > 0 && (
                    <nav aria-label="Breadcrumb">
                        <ol className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                            {crumbs.map((crumb) =>
                                crumb.url ? (
                                    <li
                                        className="text-brand-muted after:ms-2 after:text-brand-muted/60 after:content-['/']"
                                        key={crumb.label}
                                    >
                                        <a
                                            href={crumb.url}
                                            className="text-brand-muted no-underline transition-colors hover:text-brand"
                                        >
                                            {crumb.label}
                                        </a>
                                    </li>
                                ) : (
                                    <li
                                        className="font-medium text-brand"
                                        aria-current="page"
                                        key={crumb.label}
                                    >
                                        {crumb.label}
                                    </li>
                                ),
                            )}
                        </ol>
                    </nav>
                )}
                <h1 className="mb-1 font-display text-3xl leading-tight tracking-tight text-brand min-[768px]:text-4xl">
                    {title}
                </h1>
                {subtitle && (
                    <p className={subtitleClassName}>{subtitle}</p>
                )}
            </div>
            {children && <div className="flex flex-wrap gap-2">{children}</div>}
        </div>
    );
}
