import Icon from '@/components/UI/Icon';
import Chart from '@/components/common/admin/Chart';
import StatusBadge from '@/components/common/admin/StatusBadge';
import TableFooter from '@/components/common/admin/TableFooter';
import { adminColorClasses } from '@/lib/adminStyles';
import { chartOptions } from '@/utils/adminHelpers';
import { useMemo, useState } from 'react';
import CategoryActions from './CategoryActions';

const pageSize = 6;
// Shown for categories saved without an icon.
const defaultIcon = 'tag';

export default function CategoryGrid({ categories, onEdit, onDelete }) {
    console.log('Categories:', categories);
    const [currentPage, setCurrentPage] = useState(1);
    const startIndex = (currentPage - 1) * pageSize;

    const paginatedCategories = categories.slice(
        startIndex,
        startIndex + pageSize,
    );

    const shown = Math.min(
        startIndex + paginatedCategories.length,
        categories.length,
    );
    const totalPages = Math.ceil(categories.length / pageSize);
    const paginatedItems = categories.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize,
    );

    const trendOptions = useMemo(
        () =>
            categories.map((category) =>
                chartOptions({
                    type: 'bar',
                    sparkline: true,
                    height: 44,
                    colors: [category.color ?? 'primary'],
                    series: [
                        {
                            name: 'Orders',
                            data: category.trend ?? [],
                        },
                    ],
                }),
            ),
        [categories],
    );

    return (
        <section aria-labelledby="categoryGridTitle">
            <h2 className="sr-only" id="categoryGridTitle">
                All categories
            </h2>
            <div className="grid grid-cols-12 gap-6">
                {paginatedItems.map((category, index) => (
                    <div
                        className="col-span-12 min-[768px]:col-span-6"
                        key={category.name}
                    >
                        <article className="h-full min-w-0 border border-brand/10 bg-white text-brand transition-colors hover:border-brand/30">
                            <div className="p-6">
                                <div className="mb-4 flex items-start justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <span
                                            className={
                                                'inline-flex shrink-0 p-2 ' +
                                                adminColorClasses(
                                                    category.color ?? 'primary',
                                                    'soft',
                                                )
                                            }
                                        >
                                            <Icon
                                                name={
                                                    category.icon || defaultIcon
                                                }
                                                size={20}
                                            />
                                        </span>
                                        <div>
                                            <h3 className="mb-0 text-sm font-semibold">
                                                {category.name}
                                            </h3>
                                            <p className="mb-0 text-sm text-brand-muted">
                                                {category.products} products
                                            </p>
                                        </div>
                                    </div>
                                    <StatusBadge status={category.status} />
                                </div>

                                <div className="flex items-end justify-between gap-4">
                                    <div>
                                        <p className="mb-1 text-sm text-brand-muted">
                                            Revenue this month
                                        </p>
                                        <p className="mb-0 font-display text-2xl">
                                            {category.revenue}{' '}
                                            <span className="text-sm font-semibold text-success">
                                                {category.growth}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="dash-sparkline shrink-0 overflow-hidden">
                                        <Chart
                                            id={'categoryTrend' + (index + 1)}
                                            options={trendOptions[index]}
                                            label={
                                                category.name + ' weekly trend'
                                            }
                                            className="h-full min-h-0"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2 border-t border-brand/10 bg-transparent px-4 py-3 py-4">
                                <a
                                    href="/admin/products"
                                    className="inline-flex h-10 grow items-center justify-center gap-2 border border-brand/15 bg-white px-3 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                >
                                    View products
                                </a>
                                <CategoryActions
                                    category={category}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                />
                            </div>
                        </article>
                    </div>
                ))}
            </div>

            <TableFooter
                shown={shown}
                total={categories.length}
                pages={totalPages}
                current={currentPage}
                onPageChange={setCurrentPage}
                label="Categories pagination"
            />
        </section>
    );
}
