import Breadcrumb from '@/components/common/Breadcrumb';
import PageHeader from '@/components/common/PageHeader';
import { blogBreadcrumbItems } from '@/lib/data';

export default function ArticleHeader({ article }) {
    return (
        <PageHeader
            as="header"
            className="mb-8"
            eyebrow={article.category}
            eyebrowClassName="mb-4 inline-block border border-brand/15 px-3 py-1.5 text-[10px] tracking-[0.14em] text-brand uppercase"
            title={article.title}
            titleClassName="max-w-3xl font-display text-3xl leading-tight text-brand sm:text-4xl lg:text-5xl"
            footer={
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-brand-muted">
                    {article.author && (
                        <>
                            <span>
                                By{' '}
                                <span className="font-medium text-brand">
                                    {article.author}
                                </span>
                            </span>

                            <span aria-hidden="true">·</span>
                        </>
                    )}

                    <time dateTime={article.dateTime}>{article.date}</time>

                    {article.readTime && (
                        <>
                            <span aria-hidden="true">·</span>
                            <span>{article.readTime}</span>
                        </>
                    )}
                </div>
            }
        >
            <Breadcrumb
                items={[...blogBreadcrumbItems, { label: article.title }]}
                className="mb-8"
                listClassName="flex flex-wrap items-center text-xs text-brand-muted"
            />
        </PageHeader>
    );
}
