import Button from '@/components/UI/Button';

export default function SizeSelector({ sizes, selectedSize, onChange }) {
    return (
        <fieldset>
            <div className="mb-3 flex items-center justify-between gap-3">
                <legend className="text-sm font-medium text-brand">Size</legend>

                <Button
                    type="button"
                    onClick={() =>
                        document
                            .getElementById('size-guide')
                            ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="text-xs text-brand-muted underline underline-offset-4 hover:text-brand"
                >
                    Size guide
                </Button>
            </div>

            <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                    <Button
                        key={size.value}
                        type="button"
                        disabled={!size.available}
                        onClick={() => onChange(size.value)}
                        aria-pressed={selectedSize === size.value}
                        className={`min-w-12 border px-4 py-3 text-xs transition ${
                            !size.available
                                ? 'cursor-not-allowed border-brand/10 text-brand/25 line-through'
                                : selectedSize === size.value
                                  ? 'border-brand bg-brand text-white'
                                  : 'border-brand/20 text-brand hover:border-brand'
                        }`}
                    >
                        {size.value}
                    </Button>
                ))}
            </div>

            <p className="mt-3 text-xs text-brand-muted">
                Sizes marked with a line are currently unavailable.
            </p>
        </fieldset>
    );
}
