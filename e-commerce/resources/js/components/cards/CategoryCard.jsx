import { Link } from '@inertiajs/react';
import ArrowIcon from '../common/ArrowIcon';

export default function CategoryCard({ category }) {
    return (
        <Link href={category.href} className="group block">
            <div className="relative aspect-[4/5] overflow-hidden bg-brand-light">
                <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-7">
                    <p className="mb-2 text-xs text-white/75">
                        {category.description}
                    </p>

                    <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display text-2xl md:text-3xl">
                            {category.name}
                        </h3>

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/60 transition-colors group-hover:bg-white group-hover:text-brand">
                            <ArrowIcon />
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
