import Button from '@/components/UI/Button';

export default function EmptyResults({ onClear }) {
    return (
        <div className="border border-brand/10 bg-white px-6 py-16 text-center">
            <h2 className="font-display text-2xl text-brand">
                No articles found
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-brand-muted">
                We couldn't find any articles matching your search. Try another
                keyword or explore all our stories.
            </p>

            <Button
                type="button"
                onClick={onClear}
                className="mt-6 text-xs tracking-[0.12em] text-brand uppercase underline underline-offset-4 hover:text-brand-muted"
            >
                Clear filters
            </Button>
        </div>
    );
}
