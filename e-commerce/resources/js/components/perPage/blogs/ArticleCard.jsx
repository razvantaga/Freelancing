import Icon from '@/components/UI/Icon';
import { Link } from '@inertiajs/react';

export default function ArticleCard({ post }) {
    return (
        <article className="group flex h-full flex-col">
            <Link
                href={`/blogs/${post.slug}`}
                className="mb-5 block overflow-hidden bg-brand-light"
                aria-label={`Read ${post.title}`}
            >
                <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </Link>

            <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="border border-brand/15 px-3 py-1 text-[9px] tracking-[0.12em] text-brand uppercase">
                    {post.category}
                </span>

                <time className="text-xs text-brand-muted">{post.date}</time>
            </div>

            <h2 className="mb-3 font-display text-xl leading-snug text-brand sm:text-2xl">
                <Link
                    href={`/blogs/${post.slug}`}
                    className="transition-colors hover:text-brand-muted"
                >
                    {post.title}
                </Link>
            </h2>

            <p className="mb-5 flex-1 text-sm leading-7 text-brand-muted">
                {post.excerpt}
            </p>

            <Link
                href={`/blogs/${post.slug}`}
                className="inline-flex items-center gap-3 self-start text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:text-brand-muted"
            >
                Read article
                <Icon name="arrow" size={15} />
            </Link>
        </article>
    );
}
