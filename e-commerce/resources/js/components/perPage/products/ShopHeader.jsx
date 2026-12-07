import Breadcrumb from '@/components/common/Breadcrumb';
import PageHeader from '@/components/common/PageHeader';

export default function ShopHeader({ productCount, title }) {
    return (
        <PageHeader
            className="border-b border-brand/10 bg-brand-background"
            containerClassName="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20"
            headingClassName="max-w-3xl"
            eyebrow="Explore our collection"
            eyebrowClassName="text-xs font-medium tracking-[0.2em] text-brand-muted uppercase"
            title={title}
            titleClassName="mt-4 font-display text-4xl leading-tight text-brand sm:text-5xl lg:text-6xl"
            description="Considered essentials for every day. Thoughtful details, meaningful gifts and pieces made personal."
            descriptionClassName="mt-5 max-w-xl text-base leading-8 text-brand-muted"
            footer={
                <p className="mt-5 text-sm text-brand-muted">
                    {productCount} products
                </p>
            }
        >
            <Breadcrumb
                page={title}
                className="mb-8"
                listClassName="flex items-center text-sm text-brand-muted"
            />
        </PageHeader>
    );
}
