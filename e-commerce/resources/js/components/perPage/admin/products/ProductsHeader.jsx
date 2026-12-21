import Icon from '@/components/UI/Icon';
import PageHeading from '@/components/common/admin/PageHeading';

export default function ProductsHeader({ onAddProduct }) {
    return (
        <PageHeading
            title="Products"
            subtitle="Manage your personalizable catalog"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Products' },
            ]}
        >
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="upload" size={16} /> Import
            </button>
            <button
                type="button"
                onClick={onAddProduct}
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="plus" size={16} /> Add product
            </button>
        </PageHeading>
    );
}
