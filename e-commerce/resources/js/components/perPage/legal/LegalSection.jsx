export default function LegalSection({ section }) {
    return (
        <section
            id={section.id}
            className="scroll-mt-10 border-b border-brand/10 py-8 last:border-0 md:py-10"
        >
            <div className="grid gap-4 md:grid-cols-[70px_1fr] md:gap-8">
                <span className="font-display text-xl text-brand-muted/60">
                    {section.number}
                </span>

                <div>
                    <h2 className="mb-5 font-display text-2xl text-brand md:text-3xl">
                        {section.title}
                    </h2>

                    <div className="space-y-4 text-sm leading-7 text-brand-muted md:text-base md:leading-8">
                        {section.paragraphs?.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}

                        {section.list && (
                            <ul className="space-y-3 pl-5">
                                {section.list.map((item, index) => (
                                    <li key={index} className="list-disc pl-1">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        )}

                        {section.footer && (
                            <p className="pt-2">{section.footer}</p>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
