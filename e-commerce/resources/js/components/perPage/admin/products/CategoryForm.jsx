import {
    store as storeCategory,
    update as updateCategory,
} from '@/actions/App/Http/Controllers/Admin/CategoryController';

import PanelHeader from '@/components/common/admin/PanelHeader';
import Icon from '@/components/UI/Icon';

import { useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function CategoryForm({ category, onCancel, categories = [] }) {
    const isEditing = Boolean(category);

    // Form state managed by Inertia.
    const form = useForm({
        name: '',
        description: '',
        parent_id: '',
        visible: true,
    });

    const { data, setData, processing, errors, reset, clearErrors } = form;

    // Populate or reset form when selected category changes.
    useEffect(() => {
        form.setData({
            name: category?.name ?? '',
            description: category?.description ?? '',
            parent_id: category?.parent_id ?? '',
            visible: category?.visible ?? true,
        });

        clearErrors();
    }, [category]);

    // Handle input changes.
    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setData(name, type === 'checkbox' ? checked : value);
    };

    // Handle form submission.
    const handleSubmit = (event) => {
        event.preventDefault();

        if (isEditing) {
            form.submit(updateCategory(category.id), {
                preserveScroll: true,
            });
        } else {
            form.submit(storeCategory(), {
                preserveScroll: true,
                onSuccess: () => reset(),
            });
        }
    };

    return (
        <section
            className="dash-sticky min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="categoryFormTitle"
        >
            <PanelHeader
                title={isEditing ? 'Edit Category' : 'Add Category'}
                subtitle={
                    isEditing
                        ? 'Update your category information'
                        : 'Create a new group for your products'
                }
                id="categoryFormTitle"
            />

            <form className="p-6" id="categoryForm" onSubmit={handleSubmit}>
                {/* Category name */}
                <div className="mb-4">
                    <label
                        htmlFor="categoryName"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Name
                    </label>

                    <input
                        type="text"
                        id="categoryName"
                        name="name"
                        placeholder="e.g. Pet accessories"
                        value={data.name}
                        onChange={handleChange}
                        required
                        maxLength={55}
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                    />

                    {errors.name && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.name}
                        </p>
                    )}
                </div>

                {/* Parent category */}
                <div className="mb-4">
                    <label
                        htmlFor="categoryParent"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Parent category
                    </label>

                    <div className="relative">
                        <select
                            id="categoryParent"
                            name="parent_id"
                            value={data.parent_id ?? ''}
                            onChange={handleChange}
                            className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                        >
                            <option value="">None (top level)</option>

                            {categories
                                .filter((item) => item.id !== category?.id)
                                .map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                        </select>

                        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                            <Icon name="chevron-down" size={16} />
                        </span>
                    </div>

                    {errors.parent_id && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.parent_id}
                        </p>
                    )}
                </div>

                {/* Description */}
                <div className="mb-4">
                    <label
                        htmlFor="categoryDescription"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Description
                    </label>

                    <textarea
                        id="categoryDescription"
                        name="description"
                        rows={3}
                        maxLength={255}
                        value={data.description}
                        onChange={handleChange}
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                    />

                    {errors.description && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.description}
                        </p>
                    )}
                </div>

                {/* Visibility */}
                <div className="mb-6 flex items-center gap-2">
                    <input
                        className="h-4 w-4 accent-brand"
                        type="checkbox"
                        role="switch"
                        id="categoryVisible"
                        name="visible"
                        checked={data.visible}
                        onChange={handleChange}
                    />

                    <label
                        className="text-sm text-brand"
                        htmlFor="categoryVisible"
                    >
                        Show in store menu
                    </label>
                </div>

                {/* Actions */}
                <div className="flex flex-col-reverse gap-2 min-[576px]:flex-row">
                    {isEditing && (
                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={processing}
                            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-3 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:border-brand/30 hover:bg-brand-light/40 disabled:opacity-50"
                        >
                            <Icon name="close" size={14} />
                            Cancel
                        </button>
                    )}

                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 border border-brand bg-brand px-4 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 disabled:pointer-events-none disabled:opacity-50"
                    >
                        {isEditing ? (
                            <>
                                <Icon name="check" size={14} />
                                {processing ? 'Updating...' : 'Update category'}
                            </>
                        ) : (
                            <>
                                <Icon name="plus" size={14} />
                                {processing ? 'Creating...' : 'Create category'}
                            </>
                        )}
                    </button>
                </div>
            </form>
        </section>
    );
}
