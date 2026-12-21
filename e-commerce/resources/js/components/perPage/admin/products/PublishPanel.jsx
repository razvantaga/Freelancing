import Icon from '@/components/UI/Icon';
import PanelHeader from '@/components/common/admin/PanelHeader';

// Fields in data are bound to the product form; onChange is its change handler.
export default function PublishPanel({ data = {}, errors = {}, onChange }) {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="publishPanelTitle"
        >
            <PanelHeader title="Status" id="publishPanelTitle" />

            <div className="p-6">
                <label
                    htmlFor="productStatus"
                    className="mb-1.5 block text-sm font-medium text-brand"
                >
                    Visibility
                </label>
                <div className="relative mb-4">
                    <select
                        className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                        id="productStatus"
                        name="status"
                        value={data.status ?? ''}
                        onChange={onChange}
                        aria-invalid={Boolean(errors.status)}
                        aria-describedby={
                            errors.status ? 'productStatusError' : undefined
                        }
                    >
                        <option value="" disabled>
                            Select visibility
                        </option>
                        <option value="active">Active</option>
                        <option value="draft">Draft</option>
                        <option value="scheduled">Scheduled</option>
                        <option value="archived">Archived</option>
                    </select>
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                        <Icon name="chevron-down" size={16} />
                    </span>
                </div>
                {errors.status && (
                    <p
                        id="productStatusError"
                        className="-mt-2.5 mb-4 text-sm text-red-600"
                    >
                        {errors.status}
                    </p>
                )}

                <label
                    htmlFor="productPublishDate"
                    className="mb-1.5 block text-sm font-medium text-brand"
                >
                    Publish date
                </label>
                <input
                    type="date"
                    className="mb-4 w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                    id="productPublishDate"
                    name="published_at"
                    value={data.published_at ?? ''}
                    onChange={onChange}
                    aria-invalid={Boolean(errors.published_at)}
                    aria-describedby={
                        errors.published_at
                            ? 'productPublishDateError'
                            : undefined
                    }
                />
                {errors.published_at && (
                    <p
                        id="productPublishDateError"
                        className="-mt-2.5 mb-4 text-sm text-red-600"
                    >
                        {errors.published_at}
                    </p>
                )}

                <div className="flex items-center gap-2">
                    <input
                        className="h-4 w-4 accent-brand"
                        type="checkbox"
                        role="switch"
                        id="productFeatured"
                        name="is_featured"
                        checked={Boolean(data.is_featured)}
                        onChange={onChange}
                    />
                    <label
                        className="text-sm text-brand"
                        htmlFor="productFeatured"
                    >
                        Feature on the homepage
                    </label>
                </div>
            </div>
        </section>
    );
}
