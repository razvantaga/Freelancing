import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import ShopFilters from './ShopFilters';

export default function MobileFiltersDrawer({ isOpen, onClose, filtersProps }) {
    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 lg:hidden">
            <Button
                type="button"
                aria-label="Close filters"
                onClick={onClose}
                className="absolute inset-0 bg-black/40"
            />

            <aside
                role="dialog"
                aria-modal="true"
                aria-labelledby="mobileFiltersTitle"
                className="absolute inset-y-0 left-0 flex w-full max-w-sm flex-col bg-brand-background"
            >
                <div className="flex items-center justify-between border-b border-brand/10 px-5 py-5">
                    <h2
                        id="mobileFiltersTitle"
                        className="font-display text-2xl text-brand"
                    >
                        Filters
                    </h2>

                    <Button
                        type="button"
                        onClick={onClose}
                        aria-label="Close filters"
                        className="p-2 text-brand"
                    >
                        <Icon name="close" size={20} />
                    </Button>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-6">
                    <ShopFilters {...filtersProps} />
                </div>
            </aside>
        </div>
    );
}
