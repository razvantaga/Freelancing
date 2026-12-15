import Icon from '@/components/UI/Icon';
import PageHeading from '@/components/common/admin/PageHeading';

export default function CustomerDetailHeader() {
    return (
        <PageHeading
            title="Maria Ionescu"
            subtitle="Customer since March 2024"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Customers', url: '/admin/customers' },
                { label: 'Maria Ionescu' },
            ]}
        >
            <a
                href="mailto:maria.ionescu@example.com"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="mail" size={16} /> Send email
            </a>
            <a
                href="/admin/marketing"
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="tag" size={16} /> Send coupon
            </a>
        </PageHeading>
    );
}
