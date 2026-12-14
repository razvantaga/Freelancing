import React from 'react';
import Icon from '@/components/UI/Icon';
import { ADMIN_NAME, ADMIN_ROLE, NAV_GROUPS } from '@/lib/adminData.jsx';
import { setAdminSidebarOpen } from '@/lib/adminStyles';
import Avatar from './Avatar';
import ProgressBar from './ProgressBar';

export default function Sidebar({ activeNav }) {
    return (
        <aside
            className="fixed inset-y-0 left-0 z-40 h-screen dashboard-sidebar shrink-0 self-start border-e border-brand/10 bg-white text-brand min-[992px]:sticky min-[992px]:top-0"
            tabIndex={-1}
            id="dashboardSidebar"
            aria-labelledby="dashboardSidebarLabel"
            data-bs-theme="dark"
        >
            <div className="flex h-full dashboard-sidebar-inner flex-col overflow-y-auto">
                <div className="flex items-center justify-between px-6 pt-6 pb-4">
                    <a
                        href="/admin/dashboard"
                        className="m-0 inline-flex items-center gap-3 p-0 font-display text-xl tracking-tight text-brand no-underline"
                        id="dashboardSidebarLabel"
                    >
                        <span
                            className="inline-flex h-9 w-9 items-center justify-center bg-brand font-display text-lg text-white"
                            aria-hidden="true"
                        >
                            N
                        </span>
                        <span>
                            Northwind
                            <span className="ms-2 inline-flex items-center bg-brand-light px-2 py-0.5 align-middle font-body text-[10px] font-semibold tracking-[0.18em] text-brand uppercase">
                                Admin
                            </span>
                        </span>
                    </a>
                    <button
                        type="button"
                        className="inline-flex items-center justify-center p-2 text-brand-muted transition-colors after:text-xl after:leading-none after:content-['×'] hover:bg-brand-light/60 hover:text-brand min-[992px]:hidden"
                        onClick={() => setAdminSidebarOpen(false)}
                        aria-label="Close menu"
                    />
                </div>

                <nav className="grow px-4 pb-4" aria-label="Dashboard">
                    {NAV_GROUPS.map((group, groupIndex) => (
                        <React.Fragment key={group.title}>
                            <p
                                className="mx-3 mt-4 mb-2 text-xs font-medium text-brand-muted"
                                id={'navGroup' + (groupIndex + 1)}
                            >
                                {group.title}
                            </p>
                            <ul
                                className="mb-4 flex flex-col gap-1"
                                aria-labelledby={'navGroup' + (groupIndex + 1)}
                            >
                                {group.items.map((item) => (
                                    <li className="list-none" key={item.key}>
                                        <a
                                            href={item.url}
                                            className={
                                                'flex items-center gap-3 px-3 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand ' +
                                                (item.key === activeNav
                                                    ? 'bg-brand-light/70 font-medium text-brand shadow-[inset_2px_0_0_var(--color-brand)]'
                                                    : 'text-brand-muted hover:bg-brand-background hover:text-brand')
                                            }
                                            aria-current={
                                                item.key === activeNav
                                                    ? 'page'
                                                    : undefined
                                            }
                                        >
                                            <Icon name={item.icon} size={18} />
                                            <span className="grow">
                                                {item.label}
                                            </span>
                                            {item.badge && (
                                                <span className="inline-flex items-center bg-brand px-2 py-0.5 text-xs font-medium text-white tabular-nums">
                                                    {item.badge}
                                                </span>
                                            )}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </React.Fragment>
                    ))}
                </nav>

                <div className="px-4 pb-6">
                    <div className="mb-4 border border-brand/10 bg-brand-background p-4">
                        <p className="mb-1 font-display text-lg">
                            Monthly goal
                        </p>
                        <p className="mb-3 text-xs text-brand-muted">
                            $48.2k of $60k revenue reached
                        </p>
                        <ProgressBar
                            value={80}
                            color="warning"
                            label="Monthly revenue goal"
                            className="bg-brand-light"
                        />
                    </div>

                    <div className="flex items-center gap-2 border-t border-brand/10 px-2 pt-4">
                        <Avatar name={ADMIN_NAME} color="primary" />
                        <div className="min-w-0 grow">
                            <p className="mb-0 truncate text-sm font-medium text-brand">
                                {ADMIN_NAME}
                            </p>
                            <p className="mb-0 truncate text-xs text-brand-muted">
                                {ADMIN_ROLE}
                            </p>
                        </div>
                        <a
                            href="/admin/login"
                            className="inline-flex items-center justify-center p-1 text-brand-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            aria-label="Log out"
                        >
                            <Icon name="logout" size={18} />
                        </a>
                    </div>
                </div>
            </div>
        </aside>
    );
}
