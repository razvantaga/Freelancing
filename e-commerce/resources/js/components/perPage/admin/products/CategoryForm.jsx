import Icon from '@/components/UI/Icon';
import PanelHeader from '@/components/common/admin/PanelHeader';

export default function CategoryForm() {
    return (
        <section
            className="dash-sticky min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="categoryFormTitle"
        >
            <PanelHeader
                title="Add category"
                subtitle="Create a new group for your products"
                id="categoryFormTitle"
            />

            <form
                className="p-6"
                id="categoryForm"
                action="/admin/categories"
                method="post"
            >
                <div className="mb-4">
                    <label
                        htmlFor="categoryName"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Name
                    </label>
                    <input
                        type="text"
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id="categoryName"
                        name="name"
                        placeholder="e.g. Pet accessories"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label
                        htmlFor="categoryParent"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Parent category
                    </label>
                    <div className="relative">
                        <select
                            className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                            id="categoryParent"
                            name="parent"
                        >
                            <option value="">None (top level)</option>
                            <option value="apparel">Apparel</option>
                            <option value="home">Home</option>
                            <option value="accessories">Accessories</option>
                        </select>
                        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                            <Icon name="chevron-down" size={16} />
                        </span>
                    </div>
                </div>
                <div className="mb-4">
                    <label
                        htmlFor="categoryDescription"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Description
                    </label>
                    <textarea
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id="categoryDescription"
                        name="description"
                        rows={3}
                    />
                </div>
                <div className="mb-6 flex items-center gap-2">
                    <input
                        className="h-4 w-4 accent-brand"
                        type="checkbox"
                        role="switch"
                        id="categoryVisible"
                        name="visible"
                        defaultChecked
                    />
                    <label
                        className="text-sm text-brand"
                        htmlFor="categoryVisible"
                    >
                        Show in store menu
                    </label>
                </div>
                <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 border border-brand bg-brand px-4 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                    Create category
                </button>
            </form>
        </section>
    );
}
