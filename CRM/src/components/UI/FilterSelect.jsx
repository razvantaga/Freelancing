export default function FilterSelect({ label, placeholder, options, value, onChange }) {
    return (
        <select
            className="text-xs font-medium h-9 border bg-transparent border-none px-3 text-zinc-700 dark:text-zinc-200 outline-none focus:bg-zinc-800 focus:ring-2 focus:ring-orange-500/20"
            aria-label={label}
            value={value}
            onChange={(event) => onChange?.(event.target.value)}
        >
            <option value="">{placeholder}</option>
            {options.map((option) => (
                <option key={option}>{option}</option>
            ))}
        </select>
    );
}
