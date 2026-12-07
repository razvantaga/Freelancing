import ArticleFooter from './ArticleFooter';
import ArticleHeader from './ArticleHeader';

export default function ArticleContent({ article }) {
    return (
        <article>
            <ArticleHeader article={article} />

            <figure className="mb-9 overflow-hidden bg-brand-light">
                <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    className="aspect-[16/9] w-full object-cover"
                />
            </figure>

            {article.hasFullContent ? (
                <div className="blog-content text-[15px] leading-8 text-brand-muted">
                    <p className="mb-6 font-display text-xl leading-relaxed text-brand sm:text-2xl">
                        A capsule wardrobe is a small collection of versatile
                        pieces that all work together. Fewer decisions in the
                        morning, more outfits from less clothing.
                    </p>

                    <p className="mb-6">
                        Start with neutral colours that you actually wear. Navy,
                        grey, sand and white are easy to combine and rarely go
                        out of style. Then add one or two accent colours that
                        suit you.
                    </p>

                    <h2 className="mt-12 mb-4 font-display text-2xl text-brand sm:text-3xl">
                        The 10 essentials
                    </h2>

                    <p className="mb-5">
                        Building a capsule wardrobe doesn't mean giving up
                        personal style. It means choosing pieces that work
                        together and that you genuinely enjoy wearing.
                    </p>

                    <ol className="mb-8 list-decimal space-y-3 pl-6 marker:font-medium marker:text-brand">
                        <li>A well-fitted white shirt</li>
                        <li>A merino crew sweater</li>
                        <li>Straight-leg dark jeans</li>
                        <li>Tailored chino trousers</li>
                        <li>A wool blend coat</li>
                        <li>Minimal leather sneakers</li>
                        <li>A versatile midi dress or blazer</li>
                        <li>Two quality T-shirts</li>
                        <li>A leather belt</li>
                        <li>A canvas or leather tote</li>
                    </ol>

                    <blockquote className="my-12 border-l-2 border-brand px-6 py-3 sm:px-8">
                        <p className="font-display text-2xl leading-relaxed text-brand italic sm:text-3xl">
                            "Buy less, choose well, make it last."
                        </p>

                        <footer className="mt-4 text-xs tracking-[0.14em] text-brand-muted uppercase">
                            A principle we design by
                        </footer>
                    </blockquote>

                    <h2 className="mt-12 mb-4 font-display text-2xl text-brand sm:text-3xl">
                        Make it last
                    </h2>

                    <p className="mb-6">
                        Wash less often, at lower temperatures, and air-dry
                        where possible. Good care doubles the life of most
                        garments.
                    </p>

                    <p>
                        The goal is to create a wardrobe that feels effortless.
                        Start with what you already own, identify the pieces you
                        wear most and build from there. Thoughtful choices will
                        always matter more than the number of items you have.
                    </p>
                </div>
            ) : (
                <p className="blog-content text-[15px] leading-8 text-brand-muted">
                    {article.excerpt}
                </p>
            )}

            <ArticleFooter article={article} />
        </article>
    );
}
