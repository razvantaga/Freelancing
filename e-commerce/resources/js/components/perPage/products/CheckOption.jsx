import Input from '@/components/UI/Input';

export default function CheckOption({ label, checked, onChange, count }) {
    return (
        <label className="flex cursor-pointer items-center justify-between gap-3 text-sm text-brand-muted transition-colors hover:text-brand">
            <span className="flex items-center gap-3">
                <Input
                    type="checkbox"
                    checked={checked}
                    onChange={onChange}
                    className="size-4 accent-brand"
                />
                {label}
            </span>

            {count !== undefined && (
                <span className="text-xs text-brand-muted/70">{count}</span>
            )}
        </label>
    );
}
