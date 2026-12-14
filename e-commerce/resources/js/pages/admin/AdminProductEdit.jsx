import Icon from '@/components/UI/Icon';
import Chart from '@/components/common/admin/Chart';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import PanelHeader from '@/components/common/admin/PanelHeader';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';













import { PRODUCT_EDITOR_FONTS as FONTS, MEDIA_LABELS, PERFORMANCE_CHART, PRINT_AREA_FIELDS, TEXT_COLOR_OPTIONS, TEXT_COLOR_SWATCHES } from '@/lib/adminData.jsx';
import { barOptions } from '@/utils/adminHelpers';
import { default as React, useEffect, useMemo } from 'react';
import { adminAspectClass } from '../../lib/adminStyles';

/* Helper components */





function ImagePlaceholder({ label, ratio = '1x1', className = '' }) {
    return (
        <div
            className={
                adminAspectClass(ratio) +
                ' overflow-hidden bg-brand-light/60' +
                className
            }
        >
            <div
                className="flex h-full items-center justify-center px-10 py-2 text-center text-sm text-brand-muted/70"
                role="img"
                aria-label={label}
            >
                {label}
            </div>
        </div>
    );
}









/* Layout */







/* Sections */

function ProductEditHeader() {
    return (
        <PageHeading
            title="Custom Name T-Shirt"
            subtitle="SKU NW-TS-101 · Last edited Nov 22, 2026"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Products', url: '/admin/products' },
                { label: 'Edit product' },
            ]}
        >
            <a
                href="/shop"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="eye" size={16} /> Preview
            </a>
            <button
                type="submit"
                form="productEditForm"
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="check" size={16} /> Save changes
            </button>
        </PageHeading>
    );
}

function GeneralInfo() {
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

function Media() {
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
                    {MEDIA_LABELS.map((label) => (
                        <div
                            className="col-span-6 min-[768px]:col-span-3"
                            key={label}
                        >
                            <div className="relative">
                                <ImagePlaceholder label={label} ratio="1x1" />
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

function PricingInventory() {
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
                                defaultValue="24.90"
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>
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
                                name="compare_price"
                                defaultValue="29.90"
                                min="0"
                                step="0.01"
                            />
                        </div>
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
                                defaultValue="9.40"
                                min="0"
                                step="0.01"
                                aria-describedby="productCostHelp"
                            />
                        </div>
                        <div
                            id="productCostHelp"
                            className="mt-1.5 block text-sm text-brand-muted"
                        >
                            Margin: 62%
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
                            defaultValue="NW-TS-101"
                            required
                        />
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
                            defaultValue="342"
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
                            defaultValue="25"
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
                                defaultChecked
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

function PersonalizationSettings() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="personalizationSettingsTitle"
        >
            <PanelHeader
                title="Personalization"
                subtitle="Controls what customers can change in the product designer"
                id="personalizationSettingsTitle"
            />

            <div className="p-6">
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-12 min-[768px]:col-span-6">
                        <div className="flex items-center gap-2">
                            <input
                                className="h-4 w-4 accent-brand"
                                type="checkbox"
                                role="switch"
                                id="allowText"
                                name="allow_text"
                                defaultChecked
                            />
                            <label
                                className="text-sm text-brand"
                                htmlFor="allowText"
                            >
                                Allow custom text
                            </label>
                        </div>
                    </div>
                    <div className="col-span-12 min-[768px]:col-span-6">
                        <div className="flex items-center gap-2">
                            <input
                                className="h-4 w-4 accent-brand"
                                type="checkbox"
                                role="switch"
                                id="allowImage"
                                name="allow_image"
                                defaultChecked
                            />
                            <label
                                className="text-sm text-brand"
                                htmlFor="allowImage"
                            >
                                Allow image upload
                            </label>
                        </div>
                    </div>

                    <div className="col-span-12 min-[768px]:col-span-4">
                        <label
                            htmlFor="maxChars"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Max characters
                        </label>
                        <input
                            type="number"
                            className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                            id="maxChars"
                            name="max_chars"
                            defaultValue="30"
                            min="1"
                            max="200"
                        />
                    </div>
                    <div className="col-span-12 min-[768px]:col-span-4">
                        <label
                            htmlFor="maxFileSize"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Max file size
                        </label>
                        <div className="flex">
                            <input
                                type="number"
                                className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                id="maxFileSize"
                                name="max_file_size"
                                defaultValue="5"
                                min="1"
                                max="20"
                            />
                            <span className="inline-flex items-center border border-brand/15 bg-brand-light/30 px-3 py-2 text-sm text-brand-muted">
                                MB
                            </span>
                        </div>
                    </div>
                    <div className="col-span-12 min-[768px]:col-span-4">
                        <label
                            htmlFor="personalizationFee"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Personalization fee
                        </label>
                        <div className="flex">
                            <span className="inline-flex items-center border border-brand/15 bg-brand-light/30 px-3 py-2 text-sm text-brand-muted">
                                $
                            </span>
                            <input
                                type="number"
                                className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                id="personalizationFee"
                                name="personalization_fee"
                                defaultValue="3.00"
                                min="0"
                                step="0.01"
                            />
                        </div>
                    </div>

                    <fieldset className="col-span-12">
                        <legend className="mb-1.5 block text-base text-sm font-medium text-brand">
                            Print area (% of the product image)
                        </legend>
                        <div className="grid grid-cols-12 gap-4">
                            {PRINT_AREA_FIELDS.map((field) => (
                                <div
                                    className="col-span-6 col-span-12 min-[768px]:col-span-3"
                                    key={field.key}
                                >
                                    <label
                                        htmlFor={'printArea' + field.label}
                                        className="mb-1.5 block text-sm font-medium text-brand text-brand-muted"
                                    >
                                        {field.label}
                                    </label>
                                    <div className="flex text-sm">
                                        <input
                                            type="number"
                                            className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                            id={'printArea' + field.label}
                                            name={'print_area_' + field.key}
                                            defaultValue={field.value}
                                            min="0"
                                            max="100"
                                        />
                                        <span className="inline-flex items-center border border-brand/15 bg-brand-light/30 px-3 py-2 text-sm text-brand-muted">
                                            %
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </fieldset>

                    <fieldset className="col-span-12 min-[768px]:col-span-6">
                        <legend className="mb-1.5 block text-base text-sm font-medium text-brand">
                            Available fonts
                        </legend>
                        {FONTS.map((font, index) => (
                            <div className="flex items-center gap-2" key={font}>
                                <input
                                    className="h-4 w-4 accent-brand"
                                    type="checkbox"
                                    id={'font' + (index + 1)}
                                    name="fonts[]"
                                    value={font}
                                    defaultChecked
                                />
                                <label
                                    className="text-sm text-brand"
                                    htmlFor={'font' + (index + 1)}
                                >
                                    {font}
                                </label>
                            </div>
                        ))}
                    </fieldset>

                    <fieldset className="col-span-12 min-[768px]:col-span-6">
                        <legend className="mb-1.5 block text-base text-sm font-medium text-brand">
                            Available text colors
                        </legend>
                        <div className="flex flex-wrap gap-2">
                            {TEXT_COLOR_OPTIONS.map((colorName, index) => (
                                <React.Fragment key={colorName}>
                                    <input
                                        type="checkbox"
                                        className="sr-only"
                                        id={'textColor' + (index + 1)}
                                        name="text_colors[]"
                                        value={colorName.toLowerCase()}
                                        autoComplete="off"
                                        defaultChecked
                                    />
                                    <label
                                        className="inline-flex items-center justify-center gap-2 border border-brand/15 px-3 py-1.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                        htmlFor={'textColor' + (index + 1)}
                                    >
                                        <span
                                            className={
                                                'h-3 w-3 shrink-0 rounded-full border border-brand/20 ' +
                                                (TEXT_COLOR_SWATCHES[
                                                    colorName
                                                ] || 'bg-brand-light')
                                            }
                                            aria-hidden="true"
                                        />
                                        {colorName}
                                    </label>
                                </React.Fragment>
                            ))}
                        </div>
                    </fieldset>
                </div>
            </div>
        </section>
    );
}

function PublishPanel() {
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
                        defaultValue="active"
                    >
                        <option value="active">Active</option>
                        <option value="draft">Draft</option>
                        <option value="archived">Archived</option>
                    </select>
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                        <Icon name="chevron-down" size={16} />
                    </span>
                </div>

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
                    name="publish_date"
                    defaultValue="2026-11-01"
                />

                <div className="flex items-center gap-2">
                    <input
                        className="h-4 w-4 accent-brand"
                        type="checkbox"
                        role="switch"
                        id="productFeatured"
                        name="featured"
                        defaultChecked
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

function Organization() {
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
                        name="category"
                        defaultValue="apparel"
                    >
                        <option value="apparel">Apparel</option>
                        <option value="home">Home</option>
                        <option value="tech">Tech</option>
                        <option value="accessories">Accessories</option>
                        <option value="stationery">Stationery</option>
                    </select>
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                        <Icon name="chevron-down" size={16} />
                    </span>
                </div>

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
                        name="collection"
                        defaultValue="gifts"
                    >
                        <option value="">None</option>
                        <option value="gifts">Gifts for her</option>
                        <option value="teams">Team merch</option>
                        <option value="holidays">Holiday season</option>
                    </select>
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                        <Icon name="chevron-down" size={16} />
                    </span>
                </div>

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
                    defaultValue="cotton, gift, name print"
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

function ProductPerformance() {
    const chartOptions = useMemo(() => barOptions(PERFORMANCE_CHART), []);

    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="productPerformanceTitle"
        >
            <PanelHeader
                title="Performance"
                subtitle="Units sold, last 8 weeks"
                id="productPerformanceTitle"
            />

            <div className="p-6">
                <div className="mb-4 flex gap-10">
                    <div>
                        <p className="mb-1 text-xs font-medium tracking-[0.12em] text-brand-muted uppercase">
                            Units sold
                        </p>
                        <p className="mb-0 font-display text-2xl">1,284</p>
                    </div>
                    <div>
                        <p className="mb-1 text-xs font-medium tracking-[0.12em] text-brand-muted uppercase">
                            Revenue
                        </p>
                        <p className="mb-0 font-display text-2xl">$31,971</p>
                    </div>
                </div>

                <Chart
                    id="productPerformanceChart"
                    options={chartOptions}
                    label="Column chart of weekly units sold for this product"
                />
            </div>
        </section>
    );
}

export default function AdminProductEdit() {
    useEffect(() => {
        document.title = 'Edit product | Northwind Admin';
    }, []);

    return (
        <>
            <a
                className="sr-only absolute top-0 left-0 z-30 m-2 inline-flex items-center bg-brand px-4 py-2 text-xs font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
                href="#dashboard-content"
            >
                Skip to content
            </a>

            <div
                className="flex min-h-screen overflow-x-clip"
                data-dashboard=""
            >
                <Sidebar activeNav="products" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <ProductEditHeader />

                        <form
                            id="productEditForm"
                            action="/admin/products"
                            method="post"
                            encType="multipart/form-data"
                        >
                            <div className="grid grid-cols-12 gap-6">
                                <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-8">
                                    <GeneralInfo />
                                    <Media />
                                    <PricingInventory />
                                    <PersonalizationSettings />
                                </div>
                                <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-4">
                                    <PublishPanel />
                                    <Organization />
                                    <ProductPerformance />
                                </div>
                            </div>
                        </form>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
