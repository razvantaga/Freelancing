import Button from '@/components/UI/Button';

export default function BlogTags({ selectedTag, onSelect, tags }) {
    return (
        <section aria-labelledby="blogTagsTitle">
            <h2
                id="blogTagsTitle"
                className="mb-4 font-display text-xl text-brand"
            >
                Tags
            </h2>

            <div className="flex flex-wrap gap-2">
                {tags.map((tag) => {
                    const isActive = selectedTag === tag;

                    return (
                        <Button
                            key={tag}
                            type="button"
                            onClick={() => onSelect(isActive ? '' : tag)}
                            className={`rounded-full border px-3 py-2 text-xs transition-colors ${
                                isActive
                                    ? 'border-brand bg-brand text-white'
                                    : 'border-brand/15 text-brand-muted hover:border-brand hover:text-brand'
                            }`}
                        >
                            #{tag}
                        </Button>
                    );
                })}
            </div>
        </section>
    );
}
