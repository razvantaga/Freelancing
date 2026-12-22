import Icon from '@/components/UI/Icon';
import PageHeading from '@/components/common/admin/PageHeading';

// The invite dialog is TeamMemberModal, opened by the page through onInvite.
export default function TeamHeader({ onInvite }) {
    return (
        <>
            <PageHeading
                title="Team & roles"
                subtitle="Who has access to the admin and what they can do"
                crumbs={[
                    { label: 'Dashboard', url: '/admin/dashboard' },
                    { label: 'Team & roles' },
                ]}
            >
                <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    onClick={onInvite}
                >
                    <Icon name="user-plus" size={16} /> Invite member
                </button>
            </PageHeading>
        </>
    );
}
