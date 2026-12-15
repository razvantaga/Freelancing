import Icon from '@/components/UI/Icon';
import PageHeading from '@/components/common/admin/PageHeading';

export default function PersonalizationsHeader() {
    return (
        <PageHeading
            title="Design approvals"
            subtitle="Review customer designs before they are sent to production"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Design approvals' },
            ]}
        >
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="download" size={16} /> Download print files
            </button>
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-success bg-success px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-success/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="check" size={16} /> Approve selected
            </button>
        </PageHeading>
    );
}
