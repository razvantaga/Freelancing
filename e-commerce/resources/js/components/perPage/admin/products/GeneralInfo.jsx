import PanelHeader from '@/components/common/admin/PanelHeader';
import RichTextEditor from '@/components/common/admin/RichTextEditor';

// Fields in data are bound to the product form; onChange is its change handler.
export default function GeneralInfo({ data = {}, errors = {}, onChange }) {

    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="generalInfoTitle"
        >
            <PanelHeader title="General information" id="generalInfoTitle" />

            <div className="p-6">
                <div className="mb-4">
                    <label
                        htmlFor="productName"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Product name
                    </label>
                    <input
                        type="text"
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id="productName"
                        name="name"
                        value={data.name ?? ''}
                        onChange={onChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                            errors.name ? 'productNameError' : undefined
                        }
                        placeholder="Enter the product name"
                        required
                    />
                    {errors.name && (
                        <p
                            id="productNameError"
                            className="mt-1.5 text-sm text-red-600"
                        >
                            {errors.name}
                        </p>
                    )}
                </div>
                <div className="mb-4">
                    <label
                        htmlFor="productSlug"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        URL slug
                    </label>
                    <div className="flex">
                        <span className="inline-flex items-center border border-brand/15 bg-brand-light/30 px-3 py-2 text-sm text-brand-muted">
                            /product/
                        </span>
                        <input
                            type="text"
                            className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                            id="productSlug"
                            name="slug"
                            value={data.slug ?? ''}
                            onChange={onChange}
                            aria-invalid={Boolean(errors.slug)}
                            aria-describedby={
                                errors.slug ? 'productSlugError' : undefined
                            }
                            placeholder="product-name"
                            required
                        />
                    </div>
                    {errors.slug && (
                        <p
                            id="productSlugError"
                            className="mt-1.5 text-sm text-red-600"
                        >
                            {errors.slug}
                        </p>
                    )}
                </div>
                <div className="mb-4">
                    <label
                        htmlFor="productShortDescription"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Short description
                    </label>
                    <input
                        type="text"
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id="productShortDescription"
                        name="short_description"
                        value={data.short_description ?? ''}
                        onChange={onChange}
                        aria-invalid={Boolean(errors.short_description)}
                        placeholder="A short summary shown on product cards"
                        maxLength="160"
                        aria-describedby="productShortDescriptionHelp"
                    />
                    {errors.short_description && (
                        <p
                            id="productShortDescriptionError"
                            className="mt-1.5 text-sm text-red-600"
                        >
                            {errors.short_description}
                        </p>
                    )}
                    <div
                        id="productShortDescriptionHelp"
                        className="mt-1.5 block text-sm text-brand-muted"
                    >
                        Shown on product cards. Max 160 characters.
                    </div>
                </div>
                <div>
                    {/* The editor is not a form control, so it is labelled via aria-labelledby. */}
                    <span
                        id="productDescriptionLabel"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Description
                    </span>
                    <RichTextEditor
                        id="productDescription"
                        name="description"
                        labelId="productDescriptionLabel"
                        defaultValue={data.description ?? ''}
                        placeholder="Describe the product, its materials and personalization options"
                        invalid={Boolean(errors.description)}
                        describedBy={
                            errors.description
                                ? 'productDescriptionError'
                                : undefined
                        }
                        onChange={(html) =>
                            onChange({
                                target: {
                                    name: 'description',
                                    value: html,
                                    type: 'text',
                                },
                            })
                        }
                    />
                    {errors.description && (
                        <p
                            id="productDescriptionError"
                            className="mt-1.5 text-sm text-red-600"
                        >
                            {errors.description}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
}
