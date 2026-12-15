import PageHeading from '@/components/common/admin/PageHeading';

export default function CategoriesHeader() {
    return (
        <PageHeading
            title="Categories"
            subtitle="Group products so customers find them faster"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Categories' },
            ]}
        ></PageHeading>
    );
}
