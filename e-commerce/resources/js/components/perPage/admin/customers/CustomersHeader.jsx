import Icon from '@/components/UI/Icon';
import PageHeading from '@/components/common/admin/PageHeading';

export default function CustomersHeader({ onAddCustomer }) {
    return (
        <PageHeading
            title="Customers"
            subtitle="Understand who buys from you and how often"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Customers' },
            ]}
        >
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="download" size={16} /> Export
            </button>
            <button
                type="button"
                onClick={onAddCustomer}
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="user-plus" size={16} /> Add customer
            </button>
        </PageHeading>
    );
}
