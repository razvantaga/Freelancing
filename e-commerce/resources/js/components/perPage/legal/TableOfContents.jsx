export default function TableOfContents({ sections }) {
    return (
        <aside className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-8">
                <p className="mb-5 text-xs font-medium tracking-[0.18em] text-brand-muted uppercase">
                    On this page
                </p>

                <nav aria-label="Privacy policy sections">
                    <ul className="space-y-3">
                        {sections.map((section) => (
                            <li key={section.id}>
                                <a
                                    href={`#${section.id}`}
                                    className="group flex items-start gap-3 text-sm text-brand-muted transition-colors hover:text-brand"
                                >
                                    <span className="text-xs text-brand-muted/60">
                                        {section.number}
                                    </span>

                                    <span>{section.title}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </aside>
    );
}
