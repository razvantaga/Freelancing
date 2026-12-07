import Button from '@/components/UI/Button';

const variants = {
    outlined: {
        navClassName: 'mt-14 flex items-center justify-center gap-2',
        stepButtonClassName:
            'border border-brand/15 px-4 py-2 text-sm text-brand disabled:cursor-not-allowed disabled:opacity-30',
        pageButtonClassName: 'size-10 text-sm transition-colors',
        activePageClassName: 'bg-brand text-white',
        inactivePageClassName:
            'border border-brand/15 text-brand hover:bg-brand-light',
    },
    minimal: {
        navClassName:
            'mt-14 flex items-center justify-center gap-2 border-t border-brand/10 pt-8',
        stepButtonClassName:
            'flex h-10 items-center gap-2 px-3 text-xs text-brand-muted transition-colors hover:text-brand disabled:cursor-not-allowed disabled:opacity-30',
        pageButtonClassName: 'h-10 min-w-10 text-xs transition-colors',
        activePageClassName: 'bg-brand text-white',
        inactivePageClassName:
            'text-brand-muted hover:bg-brand-light hover:text-brand',
    },
};

export default function Pagination({
    currentPage,
    totalPages,
    onPageChange,
    ariaLabel = 'Pagination',
    variant = 'outlined',
}) {
    if (totalPages <= 1) return null;

    const styles = variants[variant];

    return (
        <nav aria-label={ariaLabel} className={styles.navClassName}>
            <Button
                type="button"
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                className={styles.stepButtonClassName}
            >
                Previous
            </Button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                    <Button
                        key={page}
                        type="button"
                        aria-current={currentPage === page ? 'page' : undefined}
                        onClick={() => onPageChange(page)}
                        className={`${styles.pageButtonClassName} ${
                            currentPage === page
                                ? styles.activePageClassName
                                : styles.inactivePageClassName
                        }`}
                    >
                        {page}
                    </Button>
                ),
            )}

            <Button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className={styles.stepButtonClassName}
            >
                Next
            </Button>
        </nav>
    );
}
