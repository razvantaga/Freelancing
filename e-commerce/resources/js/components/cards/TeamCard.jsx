export default function TeamCard({ member }) {
    return (
        <article className="group">
            <div className="aspect-[4/5] overflow-hidden bg-brand-light">
                <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>

            <div className="pt-4">
                <h3 className="font-display text-xl text-brand">
                    {member.name}
                </h3>

                <p className="mt-1 text-xs text-brand-muted">{member.role}</p>
            </div>
        </article>
    );
}
