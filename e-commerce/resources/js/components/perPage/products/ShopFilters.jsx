import FormField from '@/components/common/FormField';
import Button from '@/components/UI/Button';
import Input from '@/components/UI/Input';
import { categoryColors, categorySizes, currency } from '@/lib/data';
import CheckOption from './CheckOption';
import FilterSection from './FilterSection';

export default function ShopFilters({
    filters,
    setFilters,
    categoryOptions,
    maxAvailablePrice,
    onReset,
    onApply,
}) {
    const updateArrayFilter = (key, value) => {
        setFilters((current) => {
            const exists = current[key].includes(value);

            return {
                ...current,
                [key]: exists
                    ? current[key].filter((item) => item !== value)
                    : [...current[key], value],
            };
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="font-display text-xl text-brand">Filters</h2>

                <Button
                    type="button"
                    onClick={onReset}
                    className="text-xs text-brand-muted underline underline-offset-4 hover:text-brand"
                >
                    Clear all
                </Button>
            </div>

            <FilterSection title="Category">
                <div className="space-y-3">
                    {categoryOptions.map((category) => (
                        <CheckOption
                            key={category.name}
                            label={category.name}
                            count={category.count}
                            checked={filters.categories.includes(category.name)}
                            onChange={() =>
                                updateArrayFilter('categories', category.name)
                            }
                        />
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Price">
                <div className="grid grid-cols-2 gap-3">
                    <FormField
                        id="category-min-price"
                        label={`Min (${currency})`}
                        labelClassName="mb-2 block text-xs text-brand-muted"
                    >
                        <Input
                            id="category-min-price"
                            type="number"
                            min="0"
                            max={maxAvailablePrice}
                            value={filters.minPrice}
                            onChange={(event) =>
                                setFilters((current) => ({
                                    ...current,
                                    minPrice: event.target.value,
                                }))
                            }
                            placeholder="0"
                            className="w-full border border-brand/15 bg-white px-3 py-2.5 text-sm text-brand outline-none focus:border-brand"
                        />
                    </FormField>

                    <FormField
                        id="category-max-price"
                        label={`Max (${currency})`}
                        labelClassName="mb-2 block text-xs text-brand-muted"
                    >
                        <Input
                            id="category-max-price"
                            type="number"
                            min="0"
                            value={filters.maxPrice}
                            onChange={(event) =>
                                setFilters((current) => ({
                                    ...current,
                                    maxPrice: event.target.value,
                                }))
                            }
                            placeholder={String(maxAvailablePrice)}
                            className="w-full border border-brand/15 bg-white px-3 py-2.5 text-sm text-brand outline-none focus:border-brand"
                        />
                    </FormField>
                </div>
            </FilterSection>

            <FilterSection title="Size">
                <div className="flex flex-wrap gap-2">
                    {categorySizes.map((size) => {
                        const selected = filters.sizes.includes(size);

                        return (
                            <Button
                                key={size}
                                type="button"
                                onClick={() => updateArrayFilter('sizes', size)}
                                aria-pressed={selected}
                                className={`min-w-11 border px-3 py-2 text-xs transition-colors ${
                                    selected
                                        ? 'border-brand bg-brand text-white'
                                        : 'border-brand/15 bg-white text-brand hover:border-brand'
                                }`}
                            >
                                {size}
                            </Button>
                        );
                    })}
                </div>
            </FilterSection>

            <FilterSection title="Colour">
                <div className="space-y-3">
                    {categoryColors.map((color) => (
                        <label
                            key={color.value}
                            className="flex cursor-pointer items-center gap-3 text-sm text-brand-muted hover:text-brand"
                        >
                            <Input
                                type="checkbox"
                                checked={filters.colors.includes(color.value)}
                                onChange={() =>
                                    updateArrayFilter('colors', color.value)
                                }
                                className="size-4 accent-brand"
                            />

                            <span
                                className="size-5 rounded-full border border-brand/20"
                                style={{ backgroundColor: color.hex }}
                            />

                            {color.name}
                        </label>
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Availability">
                <div className="space-y-4">
                    <CheckOption
                        label="In stock only"
                        checked={filters.inStock}
                        onChange={(event) =>
                            setFilters((current) => ({
                                ...current,
                                inStock: event.target.checked,
                            }))
                        }
                    />

                    <CheckOption
                        label="On sale"
                        checked={filters.onSale}
                        onChange={(event) =>
                            setFilters((current) => ({
                                ...current,
                                onSale: event.target.checked,
                            }))
                        }
                    />
                </div>
            </FilterSection>

            <div className="flex flex-col gap-3 pt-2 lg:hidden">
                <Button
                    type="button"
                    onClick={onApply}
                    className="bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand/90"
                >
                    Show results
                </Button>
                <Button
                    type="button"
                    onClick={onReset}
                    className="border border-brand/20 px-5 py-3 text-sm text-brand"
                >
                    Reset filters
                </Button>
            </div>
        </div>
    );
}
