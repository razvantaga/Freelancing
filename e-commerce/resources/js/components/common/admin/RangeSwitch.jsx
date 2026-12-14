export default function RangeSwitch({
    items,
    active,
    label = 'Date range',
    onChange,
}) {
    return (
        <div className="inline-flex" role="group" aria-label={label}>
            {items.map((item) => (
                <button
                    key={item.key}
                    type="button"
                    className={
                        'inline-flex h-8 items-center justify-center border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ' +
                        (item.key === active
                            ? 'border-brand bg-brand text-white'
                            : 'border-brand/15 bg-white text-brand-muted hover:text-brand')
                    }
                    aria-pressed={item.key === active ? 'true' : 'false'}
                    onClick={() => onChange(item.key)}
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
}
