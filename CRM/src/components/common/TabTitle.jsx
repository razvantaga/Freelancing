import Button from "../UI/Button";

export default function TabTitle({ activeTab, subtitle, name, onClick }) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">{activeTab}</h1>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{subtitle}</p>
            </div>
            <Button name={name} type="button" onClick={onClick} />
        </div>
    );
}
