import { Link } from '@inertiajs/react';
import { useState } from 'react';

import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';

export default function ArticleFooter({ article }) {
    const [copied, setCopied] = useState(false);

    const copyArticleLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return (
        <footer className="my-12 flex flex-wrap items-center justify-between gap-5 border-y border-brand/10 py-5">
            <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                    <Link
                        key={tag}
                        href={`/blogs?tag=${encodeURIComponent(tag)}`}
                        className="rounded-full border border-brand/15 px-3 py-2 text-xs text-brand-muted transition-colors hover:border-brand hover:text-brand"
                    >
                        #{tag}
                    </Link>
                ))}
            </div>

            <div className="flex items-center gap-3">
                <span className="text-xs text-brand-muted">Share:</span>

                <a
                    href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent('I thought you might enjoy this article: ' + article.title)}`}
                    aria-label="Share by email"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-brand/15 text-brand transition-colors hover:bg-brand hover:text-white"
                >
                    <Icon name="mail" size={16} />
                </a>

                <Button
                    type="button"
                    onClick={copyArticleLink}
                    aria-label="Copy article link"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-brand/15 text-brand transition-colors hover:bg-brand hover:text-white"
                >
                    <Icon name={copied ? 'check' : 'copy'} size={16} />
                </Button>
            </div>
        </footer>
    );
}
