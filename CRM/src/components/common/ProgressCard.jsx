import Card from "./Card";
import CardHeader from "./CardHeader";

export default function ProgressCard({ id, title, linkLabel, amount, description, progress, className = "" }) {
    return (
        <Card className={className} aria-labelledby={id}>
            <CardHeader id={id} title={title} linkLabel={linkLabel} />
            <p className="mt-5 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">{amount}</p>
            <p className="mt-2 text-sm leading-5 text-zinc-500 dark:text-zinc-400">{description}</p>
            {progress && (
                <>
                    <div
                        className="mt-5 h-1 overflow-hidden bg-zinc-100 dark:bg-zinc-800"
                        role="img"
                        aria-label={progress.label}
                    >
                        <i
                            className={`block h-full ${progress.width ?? ""} bg-orange-600 dark:bg-orange-500`}
                            style={progress.percentage === undefined ? undefined : { width: `${progress.percentage}%` }}
                        />
                    </div>
                    <div className="mt-2 flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
                        <span>
                            <b className="font-semibold text-zinc-700 dark:text-zinc-200">{progress.value}</b>{" "}
                            {progress.valueLabel}
                        </span>
                        <span>{progress.remaining}</span>
                    </div>
                </>
            )}
        </Card>
    );
}
