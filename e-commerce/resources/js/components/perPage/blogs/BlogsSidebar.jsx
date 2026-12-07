import { blogTags, blogTopics } from '@/lib/data';
import BlogTags from './BlogTags';
import BlogTopics from './BlogTipics';
import RecentArticles from './RecentArticles';
import SearchForm from './SearchForm';

export default function BlogSidebar({
    search,
    setSearch,
    onSearch,
    selectedTopic,
    setSelectedTopic,
    selectedTag,
    setSelectedTag,
    recentPosts,
}) {
    return (
        <aside className="space-y-10 lg:sticky lg:top-8">
            <SearchForm
                value={search}
                onChange={setSearch}
                onSubmit={onSearch}
            />

            <BlogTopics
                topics={blogTopics}
                selectedTopic={selectedTopic}
                onSelect={setSelectedTopic}
            />

            <RecentArticles articles={recentPosts} />

            <BlogTags
                tags={blogTags}
                selectedTag={selectedTag}
                onSelect={setSelectedTag}
            />
        </aside>
    );
}
