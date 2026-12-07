import { Link } from '@inertiajs/react';

export default function RecentArticles({ articles }) {
    return (
        <section aria-labelledby="blogRecentTitle">
            <h2
                id="blogRecentTitle"
                className="mb-4 font-display text-xl text-brand"
            >
                Recent articles
            </h2>

            <ul className="space-y-5">
                {articles.slice(0, 3).map((post) => (
                    <li key={post.id}>
                        <Link
                            href={`/blogs/${post.slug}`}
                            className="block text-sm leading-6 font-medium text-brand transition-colors hover:text-brand-muted"
                        >
                            {post.title}
                        </Link>

                        <time className="mt-1 block text-xs text-brand-muted">
                            {post.date}
                        </time>
                    </li>
                ))}
            </ul>
        </section>
    );
}
