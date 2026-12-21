import Icon from '@/components/UI/Icon';
import { getPageNumbers } from '@/utils/helpers';

export default function TableFooter({
    shown,
    total,
    pages,
    current = 1,
    onPageChange,
    label = 'Table pagination',
    listClassName = '',
}) {
    const pageNumbers = getPageNumbers(current, pages || 0);

    const handlePageChange = (page) => {
        if (page === current || page < 1 || page > pages) return;
        onPageChange(page);
    };

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand/10 bg-transparent px-4 py-3">
            <p className="mb-0 text-sm text-brand-muted">
                Showing{' '}
                <span className="font-semibold text-brand">{shown}</span> of{' '}
                <span className="font-semibold text-brand">{total}</span>{' '}
                results
            </p>

            <nav aria-label={label}>
                <ul
                    className={
                        'mb-0 flex items-center gap-1 text-sm ' + listClassName
                    }
                >
                    {/* Previous */}
                    <li className="list-none">
                        <button
                            type="button"
                            disabled={current <= 1}
                            onClick={() => handlePageChange(current - 1)}
                            aria-label="Previous page"
                            className="flex items-center justify-center px-3 py-1.5 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 disabled:pointer-events-none disabled:opacity-40"
                        >
                            <Icon name="chevron-left" size={14} />
                        </button>
                    </li>

                    {/* Page numbers */}
                    {pageNumbers.map((page, index) => (
                        <li className="list-none" key={`${page}-${index}`}>
                            {page === '...' ? (
                                <span
                                    aria-hidden="true"
                                    className="flex items-center justify-center px-2 py-1.5 text-brand-muted"
                                >
                                    ...
                                </span>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => handlePageChange(page)}
                                    aria-current={
                                        page === current ? 'page' : undefined
                                    }
                                    className={
                                        'flex items-center justify-center px-3 py-1.5 text-sm transition-colors ' +
                                        (page === current
                                            ? 'bg-brand text-white'
                                            : 'text-brand-muted hover:bg-brand-light/60')
                                    }
                                >
                                    {page}
                                </button>
                            )}
                        </li>
                    ))}

                    {/* Next */}
                    <li className="list-none">
                        <button
                            type="button"
                            disabled={current >= pages}
                            onClick={() => handlePageChange(current + 1)}
                            aria-label="Next page"
                            className="flex items-center justify-center px-3 py-1.5 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 disabled:pointer-events-none disabled:opacity-40"
                        >
                            <Icon name="chevron-right" size={14} />
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    );
}
