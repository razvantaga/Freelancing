import PanelHeader from '@/components/common/admin/PanelHeader';

export default function GeneralInfo() {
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
                        defaultValue="Custom Name T-Shirt"
                        required
                    />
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
                            defaultValue="custom-name-t-shirt"
                            required
                        />
                    </div>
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
                        defaultValue="Soft organic cotton tee printed with your name, text or photo."
                        maxLength="160"
                        aria-describedby="productShortDescriptionHelp"
                    />
                    <div
                        id="productShortDescriptionHelp"
                        className="mt-1.5 block text-sm text-brand-muted"
                    >
                        Shown on product cards. Max 160 characters.
                    </div>
                </div>
                <div>
                    <label
                        htmlFor="productDescription"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Description
                    </label>
                    <textarea
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id="productDescription"
                        name="description"
                        rows="5"
                        defaultValue="Made from 100% organic cotton (180 g/m²), pre-shrunk and printed with eco-friendly water-based inks. Add up to 30 characters of text, upload your own image, or combine both."
                    />
                </div>
            </div>
        </section>
    );
}
