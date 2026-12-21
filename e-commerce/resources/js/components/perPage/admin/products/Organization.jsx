import Icon from '@/components/UI/Icon';
import PanelHeader from '@/components/common/admin/PanelHeader';

// product is the loaded product, for the fields the form does not save yet.
// Fields in data are bound to the product form; onChange is its change handler.
export default function Organization({
    product = null,
    data = {},
    errors = {},
    onChange,
    categories = [],
    collections = [],
}) {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="organizationTitle"
        >
            <PanelHeader title="Organization" id="organizationTitle" />

            <div className="p-6">
                <label
                    htmlFor="productCategory"
                    className="mb-1.5 block text-sm font-medium text-brand"
                >
                    Category
                </label>
                <div className="relative mb-4">
                    <select
                        className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                        id="productCategory"
                        name="category_id"
                        value={data.category_id ?? ''}
                        onChange={onChange}
                        aria-invalid={Boolean(errors.category_id)}
                        aria-describedby={
                            errors.category_id
                                ? 'productCategoryError'
                                : undefined
                        }
                    >
                        <option value="" disabled>
                            Select a category
                        </option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                        <Icon name="chevron-down" size={16} />
                    </span>
                </div>
                {errors.category_id && (
                    <p
                        id="productCategoryError"
                        className="-mt-2.5 mb-4 text-sm text-red-600"
                    >
                        {errors.category_id}
                    </p>
                )}

                <label
                    htmlFor="productCollection"
                    className="mb-1.5 block text-sm font-medium text-brand"
                >
                    Collection
                </label>
                <div className="relative mb-4">
                    <select
                        className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                        id="productCollection"
                        name="collection_id"
                        value={data.collection_id ?? ''}
                        onChange={onChange}
                        aria-invalid={Boolean(errors.collection_id)}
                        aria-describedby={
                            errors.collection_id
                                ? 'productCollectionError'
                                : undefined
                        }
                    >
                        <option value="">None</option>
                        {collections.map((collection) => (
                            <option key={collection.id} value={collection.id}>
                                {collection.name}
                            </option>
                        ))}
                    </select>
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                        <Icon name="chevron-down" size={16} />
                    </span>
                </div>
                {errors.collection_id && (
                    <p
                        id="productCollectionError"
                        className="-mt-2.5 mb-4 text-sm text-red-600"
                    >
                        {errors.collection_id}
                    </p>
                )}

                <label
                    htmlFor="productTags"
                    className="mb-1.5 block text-sm font-medium text-brand"
                >
                    Tags
                </label>
                <input
                    type="text"
                    className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                    id="productTags"
                    name="tags"
                    defaultValue={
                        product?.tags?.map((tag) => tag.name).join(', ') ?? ''
                    }
                    placeholder="e.g. mug, gift, photo print"
                    aria-describedby="productTagsHelp"
                />
                <div
                    id="productTagsHelp"
                    className="mt-1.5 block text-sm text-brand-muted"
                >
                    Separate tags with commas.
                </div>
            </div>
        </section>
    );
}
