import Icon from '@/components/UI/Icon';
import PanelHeader from '@/components/common/admin/PanelHeader';

export default function Organization() {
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
