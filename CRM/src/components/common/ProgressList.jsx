export default function ProgressList({ items }) {
    return (
        <ul className="mt-5 space-y-4">
            {items.map((item) => {
                const value = <b className="font-semibold tabular-nums text-zinc-900 dark:text-white">{item.value}</b>;

                return (
                    <li key={item.label}>
                        <div className="flex justify-between gap-3 text-sm">
                            <span className="text-zinc-600 dark:text-zinc-300">{item.label}</span>

                            {item.share && (
                                <span className="flex gap-3">
                                    {value}
                                    <em className="w-8 text-right text-xs not-italic text-zinc-500 dark:text-zinc-400">
                                        {item.share}
                                    </em>
                                </span>
                            )}

                            {!item.share && value}
                        </div>

                        <div className="mt-2 h-1 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                            <i
                                style={{ width: `${item.width}%` }}
                                className={`block h-full ${
                                    item.color ?? "bg-orange-600 dark:bg-orange-500"
                                }`}
                            />
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}
