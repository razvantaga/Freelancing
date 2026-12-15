import PageHeading from '@/components/common/admin/PageHeading';

export default function SettingsHeader() {
    return (
        <PageHeading
            title="Settings"
            subtitle="Store details, shipping, payments and notifications"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Settings' },
            ]}
        />
    );
}
