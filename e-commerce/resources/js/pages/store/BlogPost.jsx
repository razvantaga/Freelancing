// devide into components: ArticleHeader, ArticleContent, ArticleFooter, CommentAvatar, CommentItem, CommentsSection

import ArticleContent from '@/components/perPage/blogs/ArticleContent';
import CommentsSection from '@/components/perPage/blogs/CommentSection';
import StoreLayout from '@/layouts/StoreLayout';
import { article as articleDetails, blogPosts } from '@/lib/data';
import ErrorPage from '@/pages/store/ErrorPage';

export default function BlogPost({ slug }) {
    const post = blogPosts.find((blogPost) => blogPost.slug === slug);

    if (!post) {
        return <ErrorPage />;
    }

    const article = {
        ...post,
        ...(articleDetails.slug === slug ? articleDetails : {}),
    };

    return (
        <StoreLayout
            activePage="blog"
            className="min-h-screen bg-brand-background text-brand"
        >
            <main className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
                <div className="mx-auto max-w-[820px]">
                    <ArticleContent article={article} />

                    <CommentsSection />
                </div>
            </main>
        </StoreLayout>
    );
}
