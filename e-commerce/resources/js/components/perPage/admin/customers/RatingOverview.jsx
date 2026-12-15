import PanelHeader from '@/components/common/admin/PanelHeader';
import ProgressBar from '@/components/common/admin/ProgressBar';
import { DISTRIBUTION } from '@/lib/adminData.jsx';
import Rating from './Rating';

export default function RatingOverview() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="ratingOverviewTitle"
        >
            <PanelHeader
                title="Rating overview"
                subtitle="1,734 reviews"
                id="ratingOverviewTitle"
            />

            <div className="p-6">
                <div className="mb-6 flex items-center gap-4">
                    <p className="mb-0 font-display text-[2.5rem] leading-tight">
                        4.7
                    </p>
                    <div>
                        <Rating value={4.7} reviews={0} size={18} />
                        <p className="mb-0 text-sm text-brand-muted">
                            94% would recommend
                        </p>
                    </div>
                </div>

                <ul className="mb-0 grid list-none gap-2 p-0">
                    {DISTRIBUTION.map((row) => {
                        let color = 'danger';

                        if (row.stars >= 4) {
                            color = 'warning';
                        } else if (row.stars === 3) {
                            color = 'secondary';
                        }

                        return (
                            <li
                                className="flex items-center gap-2 text-sm"
                                key={row.stars}
                            >
                                <span className="w-6 shrink-0">
                                    {row.stars}★
                                </span>
                                <ProgressBar
                                    value={row.share}
                                    color={color}
                                    label={`${row.stars} star reviews`}
                                    className="h-1.5! grow [&>div]:opacity-70"
                                />
                                <span className="w-12 shrink-0 text-right text-brand-muted">
                                    {row.count}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
