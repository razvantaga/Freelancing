import Icon from '@/components/UI/Icon';

export default function Rating({ rating, reviews }) {
    return (
        <div className="flex flex-wrap items-center gap-2">
            <div
                className="flex items-center gap-0.5 text-amber-600"
                aria-label={`${rating} out of 5 stars`}
            >
                {[1, 2, 3, 4, 5].map((star) => (
                    <Icon
                        key={star}
                        name="star"
                        size={14}
                        className={
                            star <= Math.round(rating)
                                ? 'fill-current'
                                : 'opacity-30'
                        }
                    />
                ))}
            </div>

            <span className="text-xs text-brand-muted">
                {rating} ({reviews} reviews)
            </span>
        </div>
    );
}
