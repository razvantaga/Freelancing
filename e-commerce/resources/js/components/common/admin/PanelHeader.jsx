export default function PanelHeader({
    title,
    subtitle = '',
    id = '',
    children,
}) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand/10 px-6 py-5">
            <div>
                <h2
                    className="mb-0 font-display text-xl leading-tight text-brand"
                    id={id || undefined}
                >
                    {title}
                </h2>
                {subtitle && (
                    <p className="mt-1 mb-0 text-sm text-brand-muted">
                        {subtitle}
                    </p>
                )}
            </div>
            {children && (
                <div className="flex flex-wrap items-center gap-2">
                    {children}
                </div>
            )}
        </div>
    );
}
