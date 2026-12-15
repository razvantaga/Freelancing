import PageHeading from '@/components/common/admin/PageHeading';
import Icon from '@/components/UI/Icon';

export default function MarketingHeader() {
    return (
        <PageHeading
            title="Campaigns & coupons"
            subtitle="Promotions, discount codes and their results"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Campaigns & coupons' },
            ]}
        >
            <a
                href="#couponForm"
                className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="tag" size={16} /> New coupon
            </a>
            <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                <Icon name="megaphone" size={16} /> New campaign
            </button>
        </PageHeading>
    );
}
