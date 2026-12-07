import Icon from '@/components/UI/Icon';

export default function ContactInfoCard({ item }) {
    return (
        <div className="h-full border border-brand/10 bg-white p-6 transition-colors duration-300 hover:border-brand/25 sm:p-7">
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-brand-light text-brand">
                <Icon name={item.icon} size={20} />
            </div>

            <h2 className="mb-3 font-display text-xl text-brand">
                {item.title}
            </h2>

            <div className="space-y-1">
                {item.lines.map((line) => (
                    <p
                        key={line}
                        className="text-sm leading-6 text-brand-muted"
                    >
                        {line}
                    </p>
                ))}
            </div>
        </div>
    );
}
