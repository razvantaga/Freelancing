import PanelHeader from '@/components/common/admin/PanelHeader';

// product is the loaded product, for the fields the form does not save yet.
// Fields in data are bound to the product form; onChange is its change handler.
export default function PricingInventory({
    product = null,
    data = {},
    errors = {},
    onChange,
}) {
    const price = Number(data.price);
    const cost = Number(data.cost);
    // Margin is shown only when both price and cost are known.
    const margin =
        price > 0 && data.cost !== '' && data.cost != null
            ? Math.round(((price - cost) / price) * 100)
            : null;

    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="pricingInventoryTitle"
        >
            <PanelHeader
                title="Pricing & inventory"
                id="pricingInventoryTitle"
            />

            <div className="p-6">
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-12 min-[768px]:col-span-4">
                        <label
                            htmlFor="productPrice"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Price
                        </label>
                        <div className="flex">
                            <span className="inline-flex items-center border border-brand/15 bg-brand-light/30 px-3 py-2 text-sm text-brand-muted">
                                $
                            </span>
                            <input
                                type="number"
                                className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                id="productPrice"
                                name="price"
                                value={data.price ?? ''}
                                onChange={onChange}
                                aria-invalid={Boolean(errors.price)}
                                aria-describedby={
                                    errors.price
                                        ? 'productPriceError'
                                        : undefined
                                }
                                placeholder="0.00"
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>
                        {errors.price && (
                            <p
                                id="productPriceError"
                                className="mt-1.5 text-sm text-red-600"
                            >
                                {errors.price}
                            </p>
                        )}
                    </div>
                    <div className="col-span-12 min-[768px]:col-span-4">
                        <label
                            htmlFor="productComparePrice"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Compare-at price
                        </label>
                        <div className="flex">
                            <span className="inline-flex items-center border border-brand/15 bg-brand-light/30 px-3 py-2 text-sm text-brand-muted">
                                $
                            </span>
                            <input
                                type="number"
                                className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                id="productComparePrice"
                                name="compare_at_price"
                                value={data.compare_at_price ?? ''}
                                onChange={onChange}
                                aria-invalid={Boolean(errors.compare_at_price)}
                                aria-describedby={
                                    errors.compare_at_price
                                        ? 'productComparePriceError'
                                        : undefined
                                }
                                placeholder="0.00"
                                min="0"
                                step="0.01"
                            />
                        </div>
                        {errors.compare_at_price && (
                            <p
                                id="productComparePriceError"
                                className="mt-1.5 text-sm text-red-600"
                            >
                                {errors.compare_at_price}
                            </p>
                        )}
                    </div>
                    <div className="col-span-12 min-[768px]:col-span-4">
                        <label
                            htmlFor="productCost"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Cost per item
                        </label>
                        <div className="flex">
                            <span className="inline-flex items-center border border-brand/15 bg-brand-light/30 px-3 py-2 text-sm text-brand-muted">
                                $
                            </span>
                            <input
                                type="number"
                                className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                id="productCost"
                                name="cost"
                                value={data.cost ?? ''}
                                onChange={onChange}
                                aria-invalid={Boolean(errors.cost)}
                                placeholder="0.00"
                                min="0"
                                step="0.01"
                                aria-describedby="productCostHelp"
                            />
                        </div>
                        {errors.cost && (
                            <p
                                id="productCostError"
                                className="mt-1.5 text-sm text-red-600"
                            >
                                {errors.cost}
                            </p>
                        )}
                        <div
                            id="productCostHelp"
                            className="mt-1.5 block text-sm text-brand-muted"
                        >
                            {margin === null
                                ? 'Margin is calculated from price and cost.'
                                : 'Margin: ' + margin + '%'}
                        </div>
                    </div>
                    <div className="col-span-12 min-[768px]:col-span-4">
                        <label
                            htmlFor="productSku"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            SKU
                        </label>
                        <input
                            type="text"
                            className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                            id="productSku"
                            name="sku"
                            value={data.sku ?? ''}
                            onChange={onChange}
                            aria-invalid={Boolean(errors.sku)}
                            aria-describedby={
                                errors.sku ? 'productSkuError' : undefined
                            }
                            placeholder="e.g. NW-0001"
                            required
                        />
                        {errors.sku && (
                            <p
                                id="productSkuError"
                                className="mt-1.5 text-sm text-red-600"
                            >
                                {errors.sku}
                            </p>
                        )}
                    </div>
                    <div className="col-span-12 min-[768px]:col-span-4">
                        <label
                            htmlFor="productStock"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Stock quantity
                        </label>
                        <input
                            type="number"
                            className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                            id="productStock"
                            name="stock"
                            defaultValue={product?.stock ?? ''}
                            placeholder="0"
                            min="0"
                            required
                        />
                    </div>
                    <div className="col-span-12 min-[768px]:col-span-4">
                        <label
                            htmlFor="productLowStock"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Low stock alert at
                        </label>
                        <input
                            type="number"
                            className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                            id="productLowStock"
                            name="low_stock"
                            defaultValue={product?.low_stock_threshold ?? ''}
                            placeholder="e.g. 10"
                            min="0"
                        />
                    </div>
                    <div className="col-span-12">
                        <div className="flex items-center gap-2">
                            <input
                                className="h-4 w-4 accent-brand"
                                type="checkbox"
                                role="switch"
                                id="productBackorder"
                                name="backorder"
                                defaultChecked={Boolean(
                                    product?.inventory?.some(
                                        (row) => row.allow_backorder,
                                    ),
                                )}
                            />
                            <label
                                className="text-sm text-brand"
                                htmlFor="productBackorder"
                            >
                                Allow orders when out of stock (made to order)
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
