import Icon from '@/components/UI/Icon';
import { useRef, useState } from 'react';

export default function CategoryActions({ category, onEdit, onDelete }) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);

    const handleAction = (callback) => {
        setIsOpen(false);
        callback(category);
    };

    return (
        <div className="relative shrink-0" ref={menuRef}>
            <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center border border-brand/15 bg-white text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2"
                aria-label={`Actions for ${category.name}`}
                aria-expanded={isOpen}
                aria-haspopup="true"
                onClick={() => setIsOpen((previous) => !previous)}
            >
                <Icon name="list" size={16} />
            </button>

            {isOpen && (
                <div className="absolute top-full right-0 z-20 mt-2 min-w-44 border border-brand/10 bg-white py-1 shadow-lg">
                    <button
                        type="button"
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-brand transition-colors hover:bg-brand-light/60"
                        onClick={() => handleAction(onEdit)}
                    >
                        <Icon name="edit" size={14} />
                        Edit category
                    </button>

                    <button
                        type="button"
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-danger transition-colors hover:bg-danger/5"
                        onClick={() => handleAction(onDelete)}
                    >
                        <Icon name="trash" size={14} />
                        Delete category
                    </button>
                </div>
            )}
        </div>
    );
}
