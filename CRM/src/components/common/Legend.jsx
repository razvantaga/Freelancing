export default function Legend({ items, valueFirst = false, className = "" }) {
    return (
        <div className={`flex flex-wrap gap-x-5 text-xs ${className}`}>
            {items.map((item) => {
                const value = item.value && <b className="font-semibold text-zinc-900 dark:text-white">{item.value}</b>;
                return (
                    <span className="inline-flex items-center gap-2" key={item.label}>
                        <i className={`h-2 w-2 rounded-full ${item.color}`} />
                        {valueFirst && value && <>{value} </>}
                        {item.label}
                        {!valueFirst && value && <> {value}</>}
                    </span>
                );
            })}
        </div>
    );
}
