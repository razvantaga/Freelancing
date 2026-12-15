import Icon from '@/components/UI/Icon';

export default function Rating({ value, reviews = 0, size = 14 }) {
    const filled = Math.floor(value);

    return (
        <div className="flex items-center gap-1 text-sm">
            <span className="inline-flex text-warning">
                {[1, 2, 3, 4, 5].map((index) => (
                    <Icon
                        name={index <= filled ? 'star-fill' : 'star'}
                        size={size}
                        key={index}
                    />
                ))}
            </span>
            <span className="sr-only">Rated {value} out of 5</span>
            {reviews > 0 && (
                <span className="text-brand-muted">({reviews})</span>
            )}
        </div>
    );
}
