import Button from '@/components/UI/Button';

export default function BlogTopics({ selectedTopic, onSelect, topics }) {
    return (
        <section aria-labelledby="blogTopicsTitle">
            <h2
                id="blogTopicsTitle"
                className="mb-4 font-display text-xl text-brand"
            >
                Topics
            </h2>

            <ul className="divide-y divide-brand/10 border-y border-brand/10">
                {topics.map((topic) => {
                    const isActive = selectedTopic === topic.name;

                    return (
                        <li
                            key={topic.name}
                            className="flex items-center justify-between py-3"
                        >
                            <Button
                                type="button"
                                onClick={() =>
                                    onSelect(isActive ? '' : topic.name)
                                }
                                className={`text-left text-sm transition-colors hover:text-brand ${
                                    isActive
                                        ? 'font-medium text-brand'
                                        : 'text-brand-muted'
                                }`}
                            >
                                {topic.name}
                            </Button>

                            <span
                                className={`min-w-8 px-2 py-1 text-center text-[10px] ${
                                    isActive
                                        ? 'bg-brand text-white'
                                        : 'bg-brand-light text-brand-muted'
                                }`}
                            >
                                {topic.count}
                            </span>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
