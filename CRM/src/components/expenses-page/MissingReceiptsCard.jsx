import Card from "../common/Card";
import CardHeader from "../common/CardHeader";

export default function MissingReceiptsCard({ items, showAllMissingReceipts }) {
    return (
        <Card className="p-5" aria-labelledby="rc-h">
            <CardHeader
                id="rc-h"
                title="Receipts to add"
                linkLabel="See all"
                onLinkClick={showAllMissingReceipts}
            />
            <ul className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800">
                {items.map((itm, index) => (
                    <li
                        key={`${itm.service}-${index}`}
                        className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1 py-3 first:pt-0 last:pb-0"
                    >
                        <span className="truncate text-sm font-medium text-zinc-800 dark:text-zinc-100">
                            {itm.service}
                        </span>
                        <span className="text-sm font-medium tabular-nums text-zinc-900 dark:text-white">
                            {itm.amount}
                        </span>
                        <small className="text-xs text-zinc-500 dark:text-zinc-400">{itm.date}</small>
                        <button
                            className="justify-self-end text-xs font-medium text-orange-600 dark:text-orange-400 hover:text-orange-500 dark:hover:text-orange-300"
                            type="button"
                        >
                            Upload receipt
                        </button>
                    </li>
                ))}
            </ul>
        </Card>
    )
}