import Button from '@/components/UI/Button';

export default function ColorSelector({ colors, selectedColor, onChange }) {
    return (
        <fieldset>
            <legend className="mb-3 text-sm font-medium text-brand">
                Colour:{' '}
                <span className="font-normal text-brand-muted">
                    {selectedColor?.name}
                </span>
            </legend>

            <div className="flex flex-wrap gap-3">
                {colors.map((color) => (
                    <Button
                        key={color.value}
                        type="button"
                        onClick={() => onChange(color)}
                        aria-label={`Select ${color.name}`}
                        aria-pressed={selectedColor?.value === color.value}
                        className={`flex size-9 items-center justify-center rounded-full border transition ${
                            selectedColor?.value === color.value
                                ? 'border-brand ring-1 ring-brand ring-offset-2'
                                : 'border-brand/15 hover:border-brand/50'
                        }`}
                    >
                        <span
                            className="size-7 rounded-full border border-black/10"
                            style={{ backgroundColor: color.hex }}
                        />
                    </Button>
                ))}
            </div>
        </fieldset>
    );
}
