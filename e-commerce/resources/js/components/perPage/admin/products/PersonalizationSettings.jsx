import PanelHeader from '@/components/common/admin/PanelHeader';
import {
    PRODUCT_EDITOR_FONTS as FONTS,
    PRINT_AREA_FIELDS,
    TEXT_COLOR_OPTIONS,
    TEXT_COLOR_SWATCHES,
} from '@/lib/adminData.jsx';
import React from 'react';

export default function PersonalizationSettings({ product = null }) {
    const settings = product?.personalization_settings ?? null;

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
                                defaultChecked={Boolean(settings?.allow_text)}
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
                                defaultChecked={Boolean(settings?.allow_image)}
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
                            defaultValue={settings?.max_chars ?? ''}
                            placeholder="e.g. 30"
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
                                defaultValue={settings?.max_file_size_mb ?? ''}
                                placeholder="e.g. 5"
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
                                defaultValue={
                                    settings?.personalization_fee ?? ''
                                }
                                placeholder="0.00"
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
                                            defaultValue={
                                                settings?.[
                                                    'print_area_' + field.key
                                                ] ?? ''
                                            }
                                            placeholder={String(field.value)}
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
                                    defaultChecked={Boolean(product)}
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
                                        defaultChecked={Boolean(product)}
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
