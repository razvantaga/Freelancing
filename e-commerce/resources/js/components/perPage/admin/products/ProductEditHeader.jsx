import Icon from '@/components/UI/Icon';
import PageHeading from '@/components/common/admin/PageHeading';

export default function ProductEditHeader() {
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
