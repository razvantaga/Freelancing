import Icon from '@/components/UI/Icon';
import { ADMIN_NAME, NOTIFICATIONS } from '@/lib/adminData.jsx';
import { adminColorClasses, setAdminSidebarOpen } from '@/lib/adminStyles';
import Avatar from './Avatar';

export default function Topbar() {
    return (
        <header className="sticky top-0 z-20 border-b border-brand/10 bg-white/90 px-4 py-3 backdrop-blur min-[768px]:px-6 min-[1200px]:px-12">
            <div className="flex items-center gap-2 min-[768px]:gap-4">
                <button
                    type="button"
                    className="inline-flex items-center justify-center p-2 text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand min-[992px]:hidden"
                    onClick={() => setAdminSidebarOpen(true)}
                    aria-label="Open menu"
                >
                    <Icon name="menu" size={20} />
                </button>

                <form
                    className="hidden w-full max-w-md min-[768px]:block"
                    role="search"
                    action="/admin/orders"
                >
                    <label htmlFor="dashboardSearch" className="sr-only">
                        Search orders, products, customers
                    </label>
                    <div className="relative">
                        <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-brand-muted">
                            <Icon name="search" size={16} />
                        </span>
                        <input
                            type="search"
                            className="h-10 w-full border border-brand/10 bg-brand-background/70 pr-3 pl-10 text-sm text-brand transition-colors outline-none placeholder:text-brand-muted/70 focus:border-brand focus:bg-white"
                            id="dashboardSearch"
                            name="q"
                            placeholder="Search orders, products, customers..."
                        />
                    </div>
                </form>

                <div className="ms-auto flex items-center gap-1 min-[768px]:gap-2">
                    <span className="me-2 hidden items-center gap-2 text-sm whitespace-nowrap text-brand-muted min-[1200px]:inline-flex">
                        <Icon name="calendar" size={16} /> Mon, Nov 23, 2026
                    </span>

                    <div className="group relative">
                        <button
                            type="button"
                            className="inline-flex h-10 items-center justify-center gap-2 bg-brand px-4 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            <Icon name="plus" size={16} />{' '}
                            <span className="hidden min-[576px]:inline">
                                Create
                            </span>
                        </button>
                        <ul className="absolute top-full right-0 z-50 hidden min-w-48 border border-brand/10 bg-white p-2 text-brand shadow-sm group-hover:block focus-within:block">
                            <li>
                                <a
                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                    href="/admin/product-edit"
                                >
                                    <Icon name="package" size={16} /> New
                                    product
                                </a>
                            </li>
                            <li>
                                <a
                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                    href="/admin/categories"
                                >
                                    <Icon name="layers" size={16} /> New
                                    category
                                </a>
                            </li>
                            <li>
                                <a
                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                    href="/admin/marketing"
                                >
                                    <Icon name="tag" size={16} /> New coupon
                                </a>
                            </li>
                            <li>
                                <a
                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                    href="/admin/team"
                                >
                                    <Icon name="user-plus" size={16} /> Invite
                                    member
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="group relative">
                        <button
                            type="button"
                            className="relative inline-flex items-center justify-center p-2 text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            data-bs-toggle="dropdown"
                            data-bs-auto-close="outside"
                            aria-expanded="false"
                            aria-label="Notifications, 4 unread"
                        >
                            <Icon name="bell" size={20} />
                            <span
                                className="absolute top-0 right-0 me-2 mt-2 dashboard-dot rounded-full border-2 border-white bg-accent"
                                aria-hidden="true"
                            />
                        </button>
                        <div className="absolute top-full right-0 z-50 hidden dashboard-notifications border border-brand/10 bg-white text-brand shadow-sm group-hover:block focus-within:block">
                            <div className="flex items-center justify-between border-b border-brand/10 px-4 py-3">
                                <p className="mb-0 font-display text-lg">
                                    Notifications
                                </p>
                                <span className="inline-flex items-center bg-accent/10 px-2 py-1 text-xs font-medium text-accent">
                                    4 new
                                </span>
                            </div>
                            <ul className="mb-0 list-none p-0">
                                {NOTIFICATIONS.map((item) => (
                                    <li key={item.title}>
                                        <a
                                            href="#"
                                            className="flex w-full gap-4 px-4 py-3 text-sm whitespace-normal text-brand transition-colors hover:bg-brand-light/60"
                                        >
                                            <span
                                                className={
                                                    'inline-flex shrink-0 p-2 ' +
                                                    adminColorClasses(
                                                        item.color,
                                                    )
                                                }
                                            >
                                                <Icon
                                                    name={item.icon}
                                                    size={16}
                                                />
                                            </span>
                                            <span className="min-w-0">
                                                <span className="block text-sm font-medium">
                                                    {item.title}
                                                </span>
                                                <span className="block text-xs text-brand-muted">
                                                    {item.meta}
                                                </span>
                                                <span className="block text-xs text-brand-muted/70">
                                                    {item.time}
                                                </span>
                                            </span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <a
                                href="#"
                                className="block border-t border-brand/10 py-3 text-center text-xs font-medium tracking-[0.12em] text-brand uppercase no-underline transition-colors hover:bg-brand-light/60"
                            >
                                View all notifications
                            </a>
                        </div>
                    </div>

                    <div className="group relative">
                        <button
                            type="button"
                            className="inline-flex items-center justify-center gap-2 p-1 text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            aria-label="Account menu"
                        >
                            <Avatar name={ADMIN_NAME} color="primary" />
                            <span className="hidden text-sm font-medium whitespace-nowrap min-[1200px]:inline">
                                {ADMIN_NAME}
                            </span>
                            <span className="hidden min-[1200px]:inline">
                                <Icon name="chevron-down" size={16} />
                            </span>
                        </button>
                        <ul className="absolute top-full right-0 z-50 hidden min-w-48 border border-brand/10 bg-white p-2 text-brand shadow-sm group-hover:block focus-within:block">
                            <li>
                                <a
                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                    href="/admin/settings"
                                >
                                    <Icon name="user" size={16} /> My profile
                                </a>
                            </li>
                            <li>
                                <a
                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                    href="/admin/settings"
                                >
                                    <Icon name="settings" size={16} /> Settings
                                </a>
                            </li>
                            <li>
                                <a
                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand"
                                    href="/"
                                >
                                    <Icon name="external-link" size={16} /> View
                                    storefront
                                </a>
                            </li>
                            <li>
                                <hr className="my-1 border-t border-brand/10" />
                            </li>
                            <li>
                                <a
                                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-danger transition-colors hover:bg-danger/5"
                                    href="/admin/login"
                                >
                                    <Icon name="logout" size={16} /> Log out
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </header>
    );
}
