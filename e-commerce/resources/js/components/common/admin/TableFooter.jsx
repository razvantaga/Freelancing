import Icon from '@/components/UI/Icon';

export default function TableFooter({
    shown,
    total,
    pages,
    current = 1,
    onPageChange,
    label = 'Table pagination',
    listClassName = '',
}) {
    const pageNumbers = Array.from(
        { length: pages || 0 },
        (item, index) => index + 1,
    );

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand/10 bg-transparent px-4 py-3 py-4">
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
                    <li
                        className={
                            current === 1
                                ? 'pointer-events-none list-none opacity-50'
                                : 'list-none'
                        }
                    >
                        <a
                            className="flex items-center justify-center px-3 py-1.5 text-sm text-brand-muted transition-colors hover:bg-brand-light/60"
                            href="#"
                            aria-label="Previous page"
                            onClick={(event) => {
                                event.preventDefault();
                                onPageChange(current - 1);
                            }}
                        >
                            <Icon name="chevron-left" size={14} />
                        </a>
                    </li>
                    {pageNumbers.map((page) => (
                        <li
                            className="list-none"
                            aria-current={page === current ? 'page' : undefined}
                            key={page}
                        >
                            <a
                                className={
                                    'flex items-center justify-center px-3 py-1.5 text-sm transition-colors ' +
                                    (page === current
                                        ? 'bg-brand text-white'
                                        : 'text-brand-muted hover:bg-brand-light/60')
                                }
                                href="#"
                                onClick={(event) => {
                                    event.preventDefault();
                                    onPageChange(page);
                                }}
                            >
                                {page}
                            </a>
                        </li>
                    ))}
                    <li
                        className={
                            current >= pages
                                ? 'pointer-events-none list-none opacity-50'
                                : 'list-none'
                        }
                    >
                        <a
                            className="flex items-center justify-center px-3 py-1.5 text-sm text-brand-muted transition-colors hover:bg-brand-light/60"
                            href="#"
                            aria-label="Next page"
                            onClick={(event) => {
                                event.preventDefault();
                                onPageChange(current + 1);
                            }}
                        >
                            <Icon name="chevron-right" size={14} />
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    );
}
