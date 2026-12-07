import { usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import Breadcrumb from '@/components/common/Breadcrumb';
import PageHeader from '@/components/common/PageHeader';
import Pagination from '@/components/common/Pagination';
import ArticleCard from '@/components/perPage/blogs/ArticleCard';
import BlogSidebar from '@/components/perPage/blogs/BlogsSidebar';
import EmptyResults from '@/components/perPage/blogs/EmptyResults';
import StoreLayout from '@/layouts/StoreLayout';
import { blogPageSize as PAGE_SIZE, blogPosts as posts } from '@/lib/data';

export default function BlogsLists() {
    const { url } = usePage();
    const initialTag =
        new URL(url, 'http://localhost').searchParams.get('tag') ?? '';

    const [search, setSearch] = useState('');
    const [appliedSearch, setAppliedSearch] = useState('');
    const [selectedTopic, setSelectedTopic] = useState('');
    const [selectedTag, setSelectedTag] = useState(initialTag);
    const [currentPage, setCurrentPage] = useState(1);

    const filteredPosts = useMemo(() => {
        return posts.filter((post) => {
            const matchesSearch =
                !appliedSearch ||
                `${post.title} ${post.excerpt} ${post.category}`
                    .toLowerCase()
                    .includes(appliedSearch.toLowerCase());

            const matchesTopic =
                !selectedTopic || post.category === selectedTopic;

            const matchesTag = !selectedTag || post.tags.includes(selectedTag);

            return matchesSearch && matchesTopic && matchesTag;
        });
    }, [appliedSearch, selectedTopic, selectedTag]);

    const totalPages = Math.ceil(filteredPosts.length / PAGE_SIZE);

    const paginatedPosts = filteredPosts.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE,
    );

    const handleSearch = (event) => {
        event.preventDefault();
        setAppliedSearch(search.trim());
        setCurrentPage(1);
    };

    const handleTopicChange = (topic) => {
        setSelectedTopic(topic);
        setCurrentPage(1);
    };

    const handleTagChange = (tag) => {
        setSelectedTag(tag);
        setCurrentPage(1);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const clearFilters = () => {
        setSearch('');
        setAppliedSearch('');
        setSelectedTopic('');
        setSelectedTag('');
        setCurrentPage(1);
    };

    return (
        <StoreLayout
            activePage="blog"
            className="min-h-screen bg-brand-background text-brand"
        >
            <main className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
                <Breadcrumb
                    page="Journal"
                    className="mb-8"
                    listClassName="flex items-center text-xs text-brand-muted"
                />

                <PageHeader
                    className="mb-12 border-b border-brand/10 pb-10 lg:mb-16"
                    eyebrow="Ideas, inspiration & stories"
                    eyebrowClassName="mb-4 text-[10px] tracking-[0.2em] text-brand-muted uppercase"
                    title="Journal"
                    titleClassName="font-display text-4xl leading-tight text-brand sm:text-5xl lg:text-6xl"
                    description="Style notes, care guides and stories from our workshops. A collection of ideas to inspire a more thoughtful everyday."
                    descriptionClassName="mt-4 max-w-xl text-sm leading-7 text-brand-muted sm:text-base"
                />

                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(280px,0.85fr)] lg:gap-16">
                    <section aria-labelledby="latestArticles">
                        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                            <h2
                                id="latestArticles"
                                className="font-display text-2xl text-brand"
                            >
                                Latest articles
                            </h2>

                            <p className="text-xs text-brand-muted">
                                {filteredPosts.length}{' '}
                                {filteredPosts.length === 1
                                    ? 'article'
                                    : 'articles'}
                            </p>
                        </div>

                        {paginatedPosts.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2">
                                    {paginatedPosts.map((post) => (
                                        <ArticleCard
                                            key={post.id}
                                            post={post}
                                        />
                                    ))}
                                </div>

                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    onPageChange={handlePageChange}
                                    ariaLabel="Blog pages"
                                    variant="minimal"
                                />
                            </>
                        ) : (
                            <EmptyResults onClear={clearFilters} />
                        )}
                    </section>

                    <BlogSidebar
                        search={search}
                        setSearch={setSearch}
                        onSearch={handleSearch}
                        selectedTopic={selectedTopic}
                        setSelectedTopic={handleTopicChange}
                        selectedTag={selectedTag}
                        setSelectedTag={handleTagChange}
                        recentPosts={posts}
                    />
                </div>
            </main>
        </StoreLayout>
    );
}
