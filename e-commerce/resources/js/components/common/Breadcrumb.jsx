import { Link } from '@inertiajs/react';

export default function Breadcrumb({
    page,
    items = page ? [{ label: page }] : [],
    className = 'mb-10',
    listClassName = 'flex flex-wrap items-center text-xs text-brand-muted',
}) {
    return (
        <nav aria-label="Breadcrumb" className={className}>
            <ol className={listClassName}>
                <li>
                    <Link
                        href="/"
                        className="transition-colors hover:text-brand"
                    >
                        Home
                    </Link>
                </li>

                {items.map((item, index) => {
                    const isCurrentPage = index === items.length - 1;

                    return (
                        <li
                            key={`${item.label}-${index}`}
                            className="ml-3 flex items-center gap-3"
                        >
                            <span aria-hidden="true">/</span>

                            {item.href && !isCurrentPage ? (
                                <Link
                                    href={item.href}
                                    className="transition-colors hover:text-brand"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <span
                                    aria-current={
                                        isCurrentPage ? 'page' : undefined
                                    }
                                    className={
                                        isCurrentPage ? 'text-brand' : undefined
                                    }
                                >
                                    {item.label}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
