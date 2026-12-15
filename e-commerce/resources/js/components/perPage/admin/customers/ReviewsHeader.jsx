import Icon from '@/components/UI/Icon';
import PageHeading from '@/components/common/admin/PageHeading';

export default function ReviewsHeader() {
    return (
        <PageHeading
            title="Reviews"
            subtitle="Moderate and reply to customer feedback"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Reviews' },
            ]}
        >
            <label htmlFor="reviewsSort" className="sr-only">
                Sort reviews
            </label>
            <div className="relative">
                <select
                    className="appearance-none border border-brand/15 bg-white py-2.5 pr-10 pl-4 text-sm text-brand transition-colors outline-none focus:border-brand"
                    id="reviewsSort"
                    name="sort"
                >
                    <option value="newest">Newest first</option>
                    <option value="lowest">Lowest rating</option>
                    <option value="unanswered">Unanswered</option>
                </select>
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                    <Icon name="chevron-down" size={16} />
                </span>
            </div>
        </PageHeading>
    );
}
