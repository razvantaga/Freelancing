import Icon from '@/components/UI/Icon';
import ImagePlaceholder from '@/components/common/admin/ImagePlaceholder';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { MEDIA_LABELS } from '@/lib/adminData.jsx';

export default function Media({ product = null }) {
    // Edit mode shows the product's own images; add mode shows the slot labels.
    const labels = product
        ? (product.images ?? []).map(
              (image) =>
                  image.label || image.alt || image.path.split('/').pop(),
          )
        : MEDIA_LABELS;

    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="productMediaTitle"
        >
            <PanelHeader
                title="Media"
                subtitle="The first image is used as the personalization canvas"
                id="productMediaTitle"
            />

            <div className="p-6">
                <div className="grid grid-cols-12 gap-4">
                    {product && labels.length === 0 && (
                        <p className="col-span-12 text-sm text-brand-muted">
                            This product has no images yet.
                        </p>
                    )}
                    {labels.map((label, index) => (
                        <div
                            className="col-span-6 min-[768px]:col-span-3"
                            key={label + index}
                        >
                            <div className="relative">
                                <ImagePlaceholder
                                    label={label}
                                    ratio="1x1"
                                    labelClassName="h-full px-10 py-2"
                                />
                                <button
                                    type="button"
                                    className="absolute top-0 right-0 m-2 inline-flex h-7 w-7 items-center justify-center gap-2 border border-brand/10 bg-white leading-none font-medium text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                    aria-label={'Remove ' + label + ' image'}
                                >
                                    <Icon name="close" size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <label
                    htmlFor="productImages"
                    className="mt-4 block dash-dropzone border border-2 border-brand/10 border-brand/20 px-4 py-6 text-center"
                >
                    <span className="mx-auto mb-2 inline-flex shrink-0 bg-primary/10 p-2 text-brand">
                        <Icon name="upload" size={20} />
                    </span>
                    <span className="block font-semibold">
                        Drop images here or click to upload
                    </span>
                    <span className="block text-sm text-brand-muted">
                        PNG or JPG, at least 1200 × 1200 px
                    </span>
                    <input
                        type="file"
                        className="sr-only"
                        id="productImages"
                        name="images[]"
                        accept="image/png, image/jpeg"
                        multiple
                    />
                </label>
            </div>
        </section>
    );
}
