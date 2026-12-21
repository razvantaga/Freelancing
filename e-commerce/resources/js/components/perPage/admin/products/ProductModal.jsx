import {
    store as storeProduct,
    update as updateProduct,
} from '@/actions/App/Http/Controllers/Admin/ProductController';

import Modal from '@/components/common/admin/Modal';
import Icon from '@/components/UI/Icon';
import GeneralInfo from './GeneralInfo';
import Media from './Media';
import Organization from './Organization';
import PersonalizationSettings from './PersonalizationSettings';
import PricingInventory from './PricingInventory';
import ProductPerformance from './ProductPerformance';
import PublishPanel from './PublishPanel';
import { useForm } from '@inertiajs/react';
import { useEffect } from 'react';

// Add / edit product dialog. product is the table row (null when adding);
// details is the full product loaded for editing.
export default function ProductModal({ isOpen, product, details = null, isLoading = false, categories = [], collections = [], onClose }) {
    const isEditing = Boolean(product);
    const isUnavailable = isEditing && !isLoading && !details;

    function validateProduct(values) {
        const validationErrors = {};

        // General information
        if (!values.name?.trim()) {
            validationErrors.name = 'Product name is required.';
        } else if (values.name.length > 255) {
            validationErrors.name = 'Product name cannot exceed 255 characters.';
        }

        if (!values.slug?.trim()) {
            validationErrors.slug = 'Product slug is required.';
        } else if (values.slug.length > 255) {
            validationErrors.slug = 'Product slug cannot exceed 255 characters.';
        }

        if (!values.sku?.trim()) {
            validationErrors.sku = 'SKU is required.';
        } else if (values.sku.length > 64) {
            validationErrors.sku = 'SKU cannot exceed 64 characters.';
        }

        if (values.short_description?.length > 500) {
            validationErrors.short_description =
                'Short description cannot exceed 500 characters.';
        }

        // Pricing
        if (values.price === '' || values.price === null || values.price === undefined) {
            validationErrors.price = 'Product price is required.';
        } else if (!Number.isFinite(Number(values.price)) || Number(values.price) <= 0) {
            validationErrors.price = 'Product price must be greater than zero.';
        }

        if (values.compare_at_price !== '' && values.compare_at_price !== null) {
            if (
                !Number.isFinite(Number(values.compare_at_price)) ||
                Number(values.compare_at_price) <= 0
            ) {
                validationErrors.compare_at_price =
                    'Compare-at price must be a valid positive amount.';
            } else if (Number(values.compare_at_price) <= Number(values.price)) {
                validationErrors.compare_at_price =
                    'Compare-at price should be greater than the product price.';
            }
        }

        if (values.cost !== '' && values.cost !== null) {
            if (!Number.isFinite(Number(values.cost)) || Number(values.cost) < 0) {
                validationErrors.cost = 'Cost must be zero or greater.';
            }
        }

        // Organization
        if (
            values.category_id !== '' &&
            !Number.isInteger(Number(values.category_id))
        ) {
            validationErrors.category_id = 'Please select a valid category.';
        }

        if (
            values.collection_id !== '' &&
            !Number.isInteger(Number(values.collection_id))
        ) {
            validationErrors.collection_id = 'Please select a valid collection.';
        }

        if (!Array.isArray(values.tags)) {
            validationErrors.tags = 'Tags must be a valid list.';
        }

        // Publishing
        const allowedStatuses = ['active', 'draft', 'scheduled', 'archived'];

        if (!allowedStatuses.includes(values.status)) {
            validationErrors.status = 'Please select a valid product status.';
        }

        if (values.status === 'scheduled' && !values.published_at) {
            validationErrors.published_at =
                'A publication date is required for scheduled products.';
        }

        // Media
        if (!Array.isArray(values.images)) {
            validationErrors.images = 'Images must be a valid list.';
        }

        // Product features
        if (!Array.isArray(values.features)) {
            validationErrors.features = 'Features must be a valid list.';
        }

        if (!Array.isArray(values.description_details)) {
            validationErrors.description_details =
                'Description details must be a valid list.';
        }

        // Variants
        if (!Array.isArray(values.variants)) {
            validationErrors.variants = 'Variants must be a valid list.';
        }

        // Personalization
        if (
            typeof values.personalization_settings !== 'object' ||
            values.personalization_settings === null ||
            Array.isArray(values.personalization_settings)
        ) {
            validationErrors.personalization_settings =
                'Personalization settings must be a valid object.';
        }

        return validationErrors;
    }

    const form = useForm({
        // General info
        name: details?.name ?? '',
        slug: details?.slug ?? '',
        sku: details?.sku ?? '',
        short_description: details?.short_description ?? '',
        description: details?.description ?? '',
        description_details: details?.description_details ?? [],
        features: details?.features ?? [],
        material: details?.material ?? '',
        fit: details?.fit ?? '',
        care: details?.care ?? '',
        origin: details?.origin ?? '',
        badge: details?.badge ?? '',

        // Media
        images: details?.images ?? [],

        // Pricing
        price: details?.price ?? '',
        compare_at_price: details?.compare_at_price ?? '',
        cost: details?.cost ?? '',

        // Inventory
        variants: details?.variants ?? [],

        // Personalization
        personalization_settings: details?.personalization_settings ?? {},

        // Organization
        category_id: details?.category_id ?? '',
        collection_id: details?.collection_id ?? '',
        tags: details?.tags?.map(tag => tag.id) ?? [],

        // Publishing
        is_featured: details?.is_featured ?? false,
        status: details?.status ?? 'draft',
        published_at: details?.published_at?.slice(0, 10) ?? '',
    });

    const { data, setData, processing, errors, reset, clearErrors, setError } = form;

    useEffect(() => {
        form.setData({
            name: details?.name ?? '',
            slug: details?.slug ?? '',
            sku: details?.sku ?? '',
            short_description: details?.short_description ?? '',
            description: details?.description ?? '',
            description_details: details?.description_details ?? [],
            features: details?.features ?? [],
            material: details?.material ?? '',
            fit: details?.fit ?? '',
            care: details?.care ?? '',
            origin: details?.origin ?? '',
            badge: details?.badge ?? '',

            // Media
            images: details?.images ?? [],

            // Pricing
            price: details?.price ?? '',
            compare_at_price: details?.compare_at_price ?? '',
            cost: details?.cost ?? '',

            // Inventory
            variants: details?.variants ?? [],

            // Personalization
            personalization_settings: details?.personalization_settings ?? {},

            // Organization
            category_id: details?.category_id ?? '',
            collection_id: details?.collection_id ?? '',
            tags: details?.tags?.map(tag => tag.id) ?? [],

            // Publishing
            is_featured: details?.is_featured ?? false,
            status: details?.status ?? 'draft',
            published_at: details?.published_at?.slice(0, 10) ?? '',
        });

        clearErrors();
    }, [details]);

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        const nextValue = type === 'checkbox' ? checked : value;

        setData(name, nextValue);

        if (errors[name]) {
            const fieldError = validateProduct({
                ...data,
                [name]: nextValue,
            })[name];

            if (fieldError) {
                setError(name, fieldError);
            } else {
                clearErrors(name);
            }
        }
    }

    function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = validateProduct(data);

        if (Object.keys(validationErrors).length > 0) {
            clearErrors();
            setError(validationErrors);
            return;
        }

        if (isEditing) {
            form.submit(updateProduct(product.id), {
                preserveScroll: true,
                // The redirect reloads the table; the modal closes on success.
                onSuccess: () => onClose(),
            });
        } else {
            form.submit(storeProduct(), {
                preserveScroll: true,
                onSuccess: () => {
                    reset();
                    onClose();
                },
            });
        }
    };

    return (
        <Modal
            id="productModal"
            isOpen={isOpen}
            onClose={onClose}
            title={isEditing ? 'Edit ' + product.name : 'Add product'}
            widthClassName="max-w-6xl"
            footer={
                <>
                    <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="productModalForm"
                        disabled={isLoading || isUnavailable || processing}
                        className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                        {isEditing ? (
                            <>
                                <Icon name="check" size={16} /> Save changes
                            </>
                        ) : (
                            <>
                                <Icon name="plus" size={16} /> Create product
                            </>
                        )}
                    </button>
                </>
            }
        >
            {isLoading && (
                <p className="py-12 text-center text-sm text-brand-muted">
                    Loading product details...
                </p>
            )}

            {isUnavailable && (
                <p className="py-12 text-center text-sm text-danger">
                    The product details could not be loaded. Close the window
                    and try again.
                </p>
            )}

            {/* Saving is not wired to the backend yet, so submit stays on the page. */}
            {!isLoading && !isUnavailable && (
                <form
                    id="productModalForm"
                    encType="multipart/form-data"
                    noValidate
                    onSubmit={(event) => handleSubmit(event)}
                >
                    <div className="grid grid-cols-12 gap-6">
                        <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-8">
                            <GeneralInfo
                                data={data}
                                errors={errors}
                                onChange={handleChange}
                            />
                            <Media product={details} />
                            <PricingInventory
                                product={details}
                                data={data}
                                errors={errors}
                                onChange={handleChange}
                            />
                            <PersonalizationSettings product={details} />
                        </div>
                        <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-4">
                            <PublishPanel
                                data={data}
                                errors={errors}
                                onChange={handleChange}
                            />
                            <Organization
                                product={details}
                                data={data}
                                errors={errors}
                                onChange={handleChange}
                                categories={categories}
                                collections={collections}
                            />
                            {isEditing && <ProductPerformance />}
                        </div>
                    </div>
                </form>
            )}
        </Modal>
    );
}
