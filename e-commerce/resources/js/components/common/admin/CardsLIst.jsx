import StatCard from "./StatCard";

export default function CardList({ cardsList }) {
    return (
        <section className="mb-6" aria-label="Traffic indicators">
            <div className="grid grid-cols-12 gap-6">
                {cardsList.map((card) => (
                    <div
                        className="col-span-12 min-[576px]:col-span-6 min-[1400px]:col-span-3"
                        key={card.id}
                    >
                        <StatCard card={card} />
                    </div>
                ))}
            </div>
        </section>
    )
}