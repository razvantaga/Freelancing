import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import { Link } from '@inertiajs/react';

import { accountNavigationItems } from '@/lib/data';

export default function AccountSidebar({ user, activeTab, onTabChange }) {
    const initials = `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`;

    return (
        <aside className="h-fit border border-brand/10 bg-white p-5 md:p-6">
            <div className="mb-7 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-medium text-white">
                    {initials || 'U'}
                </div>

                <div className="min-w-0">
                    <p className="truncate font-medium text-brand">
                        {user.firstName} {user.lastName}
                    </p>

                    <p className="mt-1 truncate text-xs text-brand-muted">
                        {user.email}
                    </p>
                </div>
            </div>

            <p className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-brand-muted uppercase">
                Account menu
            </p>

            <nav aria-label="Account sections" className="space-y-1">
                {accountNavigationItems.map((item) => {
                    const isActive = activeTab === item.id;

                    return (
                        <Button
                            key={item.id}
                            type="button"
                            onClick={() => onTabChange(item.id)}
                            aria-current={isActive ? 'page' : undefined}
                            className={`flex w-full items-center gap-3 px-3 py-3 text-left text-sm transition-colors ${
                                isActive
                                    ? 'bg-brand text-white'
                                    : 'text-brand-muted hover:bg-brand-light/60 hover:text-brand'
                            }`}
                        >
                            <Icon name={item.icon} size={18} />
                            {item.label}
                        </Button>
                    );
                })}

                <Link
                    href="/wishlist"
                    className="flex items-center gap-3 px-3 py-3 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                >
                    <Icon name="heart" size={18} />
                    Wishlist
                </Link>

                <Link
                    href="/login"
                    className="flex items-center gap-3 px-3 py-3 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                >
                    <Icon name="user" size={18} />
                    Log in
                </Link>
            </nav>
        </aside>
    );
}
