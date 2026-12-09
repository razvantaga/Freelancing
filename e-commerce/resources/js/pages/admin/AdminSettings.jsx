import { setAdminSidebarOpen, adminColorClasses } from '../../lib/adminStyles';
import React, { useEffect, useRef, useState } from 'react';

const ADMIN_NAME = 'Andreea Pop';
const ADMIN_ROLE = 'Store manager';

const NAV_GROUPS = [
  { title: 'Overview', items: [
    { key: 'dashboard', label: 'Dashboard', icon: 'dashboard', url: '/admin/dashboard' },
    { key: 'analytics', label: 'Analytics', icon: 'activity', url: '/admin/analytics' },
    { key: 'reports', label: 'Reports', icon: 'file-text', url: '/admin/reports' }
  ] },
  { title: 'Sales', items: [
    { key: 'orders', label: 'Orders', icon: 'cart', url: '/admin/orders', badge: '12' },
    { key: 'personalizations', label: 'Design approvals', icon: 'palette', url: '/admin/personalizations', badge: '8' },
    { key: 'customers', label: 'Customers', icon: 'users', url: '/admin/customers' }
  ] },
  { title: 'Catalog', items: [
    { key: 'products', label: 'Products', icon: 'package', url: '/admin/products' },
    { key: 'categories', label: 'Categories', icon: 'layers', url: '/admin/categories' },
    { key: 'inventory', label: 'Inventory', icon: 'archive', url: '/admin/inventory' }
  ] },
  { title: 'Marketing', items: [
    { key: 'marketing', label: 'Campaigns & coupons', icon: 'megaphone', url: '/admin/marketing' },
    { key: 'reviews', label: 'Reviews', icon: 'message', url: '/admin/reviews' }
  ] },
  { title: 'Administration', items: [
    { key: 'team', label: 'Team & roles', icon: 'shield', url: '/admin/team' },
    { key: 'settings', label: 'Settings', icon: 'settings', url: '/admin/settings' }
  ] }
];

const NOTIFICATIONS = [
  { icon: 'cart', color: 'primary', title: 'New order #NW-10482', meta: '3 items · $86.70', time: '2 min ago' },
  { icon: 'palette', color: 'accent', title: 'Design waiting for approval', meta: 'Custom Hoodie · Alex Popescu', time: '18 min ago' },
  { icon: 'alert-triangle', color: 'warning', title: 'Low stock: Photo Mug 330ml', meta: '18 units left', time: '1 h ago' },
  { icon: 'message', color: 'success', title: 'New 5-star review', meta: 'Custom Name T-Shirt', time: '3 h ago' }
];

const STATUS_COLORS = {
  'Active': 'success', 'Delivered': 'success', 'Paid': 'success', 'Approved': 'success', 'Published': 'success', 'In stock': 'success', 'Completed': 'success', 'Running': 'success',
  'Shipped': 'info', 'Scheduled': 'info', 'In production': 'info',
  'Processing': 'warning', 'Low stock': 'warning', 'In review': 'warning', 'Pending': 'warning', 'Paused': 'warning',
  'Cancelled': 'danger', 'Out of stock': 'danger', 'Needs changes': 'danger', 'Failed': 'danger', 'Expired': 'danger',
  'Refunded': 'accent', 'VIP': 'primary', 'Returning': 'info', 'New': 'accent',
  'Draft': 'secondary', 'Invited': 'secondary'
};

const SETTINGS_TABS = [
  { id: 'general', label: 'General', description: 'Store name, contact, currency', icon: 'settings' },
  { id: 'shipping', label: 'Shipping', description: 'Zones, rates, production time', icon: 'truck' },
  { id: 'payments', label: 'Payments', description: 'Providers and checkout', icon: 'credit-card' },
  { id: 'notifications', label: 'Notifications', description: 'Emails and alerts', icon: 'bell' }
];

const SHIPPING_ZONES = [
  { name: 'Romania', methods: 'Standard courier, Express courier, Easybox', rate: 'from $4.90', free: 'Free over $50', status: 'Active' },
  { name: 'European Union', methods: 'Standard international', rate: 'from $9.90', free: 'Free over $100', status: 'Active' },
  { name: 'United Kingdom', methods: 'Standard international', rate: 'from $12.90', free: '-', status: 'Paused' }
];

const PAYMENT_PROVIDERS = [
  { name: 'Card payments', description: 'Visa, Mastercard, Maestro', icon: 'credit-card', color: 'primary', status: 'Active', enabled: true },
  { name: 'PayPal', description: 'Redirect to PayPal checkout', icon: 'globe', color: 'info', status: 'Active', enabled: true },
  { name: 'Apple Pay & Google Pay', description: 'Express checkout on mobile', icon: 'smartphone', color: 'dark', status: 'Active', enabled: true },
  { name: 'Cash on delivery', description: 'Extra fee: $2.00', icon: 'dollar', color: 'success', status: 'Paused', enabled: false }
];

const NOTIFICATION_EVENTS = [
  { key: 'new_order', label: 'New order placed', email: true, app: true },
  { key: 'design_uploaded', label: 'Design waiting for approval', email: false, app: true },
  { key: 'low_stock', label: 'Product low on stock', email: true, app: true },
  { key: 'new_review', label: 'New customer review', email: false, app: true },
  { key: 'refund_request', label: 'Refund requested', email: true, app: true },
  { key: 'daily_report', label: 'Daily sales report', email: true, app: false }
];

const ICON_PATHS = {
  'search': <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
  'user': <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
  'menu': <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>,
  'truck': <><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>,
  'shield': <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  'package': <><line x1="16.5" y1="9.4" x2="7.5" y2="4.21" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>,
  'logout': <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
  'credit-card': <><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></>,
  'tag': <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>,
  'plus': <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>,
  'dashboard': <><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></>,
  'activity': <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
  'users': <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
  'user-plus': <><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></>,
  'cart': <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>,
  'dollar': <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>,
  'layers': <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>,
  'archive': <><polyline points="21 8 21 21 3 21 3 8" /><rect x="1" y="3" width="22" height="5" /><line x1="10" y1="12" x2="14" y2="12" /></>,
  'megaphone': <><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></>,
  'message': <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  'file-text': <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></>,
  'settings': <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>,
  'bell': <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></>,
  'calendar': <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
  'globe': <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
  'smartphone': <><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></>,
  'palette': <><circle cx="13.5" cy="6.5" r="1.5" /><circle cx="17.5" cy="10.5" r="1.5" /><circle cx="8.5" cy="7.5" r="1.5" /><circle cx="6.5" cy="12.5" r="1.5" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.75 1.5-1.66 0-.43-.17-.83-.44-1.12-.28-.29-.44-.68-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z" /></>,
  'alert-triangle': <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>,
  'chevron-down': <polyline points="6 9 12 15 18 9" />,
  'external-link': <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>
};

function Icon({ name, size = 20, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICON_PATHS[name] || null}
    </svg>
  );
}

function StatusBadge({ status }) {
  const color = STATUS_COLORS[status] || 'secondary';

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium whitespace-nowrap ${adminColorClasses(color)}`}>
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${adminColorClasses(color, 'solid')}`} aria-hidden="true" />
      {status}
    </span>
  );
}

function Avatar({ name, color = 'primary', size = '' }) {
  const initials = (name || '').split(' ').slice(0, 2).map((part) => part.charAt(0)).join('');
  const sizeClass = size ? ` dash-avatar-${size}` : '';

  return (
    <span className={`dash-avatar${sizeClass} inline-flex items-center justify-center shrink-0 rounded-full font-bold uppercase ${adminColorClasses(color)}`} aria-hidden="true">{initials}</span>
  );
}

function PageHeading({ title, subtitle = '', crumbs = [], children }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
      <div>
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs mb-2">
              {crumbs.map((crumb) => (crumb.url ? (
                <li className="text-brand-muted after:ms-2 after:text-brand-muted/60 after:content-['/']" key={crumb.label}><a href={crumb.url} className="text-brand-muted transition-colors hover:text-brand no-underline">{crumb.label}</a></li>
              ) : (
                <li className="text-brand font-medium" aria-current="page" key={crumb.label}>{crumb.label}</li>
              )))}
            </ol>
          </nav>
        )}
        <h1 className="font-display text-3xl leading-tight tracking-tight text-brand mb-1 min-[768px]:text-4xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-brand-muted mb-0">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

function PanelHeader({ title, subtitle = '', id = '', children }) {
  return (
    <div className="border-b border-brand/10 px-6 py-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="font-display text-xl leading-tight text-brand mb-0" id={id || undefined}>{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-brand-muted mb-0">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

function ProgressBar({ value, color = 'primary', label = 'Progress', className = '' }) {
  const barRef = useRef(null);

  useEffect(() => {
    const number = parseFloat(value);

    if (Number.isNaN(number)) {
      console.warn('ProgressBar: invalid value', value);
      return;
    }

    barRef.current.style.width = `${Math.min(Math.max(number, 0), 100)}%`;
  }, [value]);

  return (
    <div className={`h-2 w-full overflow-hidden bg-brand-light${className ? ` ${className}` : ''}`} role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin="0" aria-valuemax="100">
      <div className={`h-full transition-all ${adminColorClasses(color, 'solid')}`} ref={barRef} />
    </div>
  );
}

function Sidebar({ activeNav }) {
  return (
    <aside className="dashboard-sidebar border-e border-brand/10 bg-white text-brand fixed inset-y-0 left-0 z-40 h-screen min-[992px]:sticky min-[992px]:top-0 self-start shrink-0" tabIndex="-1" id="dashboardSidebar" aria-labelledby="dashboardSidebarLabel" data-bs-theme="dark">
      <div className="dashboard-sidebar-inner flex flex-col h-full overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <a href="/admin/dashboard" className="font-display text-xl tracking-tight no-underline inline-flex items-center gap-3 text-brand m-0 p-0" id="dashboardSidebarLabel">
            <span className="inline-flex h-9 w-9 items-center justify-center bg-brand font-display text-lg text-white" aria-hidden="true">N</span>
            <span>Northwind<span className="inline-flex items-center px-2 py-0.5 font-body text-[10px] font-semibold tracking-[0.18em] uppercase align-middle ms-2 bg-brand-light text-brand">Admin</span></span>
          </a>
          <button type="button" className="inline-flex items-center justify-center p-2 text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand after:content-['×'] after:text-xl after:leading-none min-[992px]:hidden" onClick={() => setAdminSidebarOpen(false)} aria-label="Close menu" />
        </div>

        <nav className="grow px-4 pb-4" aria-label="Dashboard">
          {NAV_GROUPS.map((group, groupIndex) => (
            <React.Fragment key={group.title}>
              <p className="text-xs font-medium text-brand-muted mx-3 mt-4 mb-2" id={`navGroup${groupIndex + 1}`}>{group.title}</p>
              <ul className="flex gap-1 flex-col mb-4" aria-labelledby={`navGroup${groupIndex + 1}`}>
                {group.items.map((item) => {
                  const isActive = item.key === activeNav;

                  return (
                    <li className="list-none" key={item.key}>
                      <a href={item.url} className={`flex items-center gap-3 px-3 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand ${isActive ? 'bg-brand-light/70 font-medium text-brand shadow-[inset_2px_0_0_var(--color-brand)]' : 'text-brand-muted hover:bg-brand-background hover:text-brand'}`} aria-current={isActive ? 'page' : undefined}>
                        <Icon name={item.icon} size={18} />
                        <span className="grow">{item.label}</span>
                        {item.badge && <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium tabular-nums bg-brand text-white">{item.badge}</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </React.Fragment>
          ))}
        </nav>

        <div className="px-4 pb-6">
          <div className="border border-brand/10 bg-brand-background p-4 mb-4">
            <p className="font-display text-lg mb-1">Monthly goal</p>
            <p className="text-xs text-brand-muted mb-3">$48.2k of $60k revenue reached</p>
            <ProgressBar value={80} color="warning" label="Monthly revenue goal" className="bg-brand-light" />
          </div>

          <div className="flex items-center gap-2 border-t border-brand/10 px-2 pt-4">
            <Avatar name={ADMIN_NAME} color="primary" />
            <div className="min-w-0 grow">
              <p className="text-sm font-medium text-brand truncate mb-0">{ADMIN_NAME}</p>
              <p className="text-xs text-brand-muted truncate mb-0">{ADMIN_ROLE}</p>
            </div>
            <a href="/admin/login" className="inline-flex items-center justify-center p-1 text-brand-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" aria-label="Log out"><Icon name="logout" size={18} /></a>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-brand/10 bg-white/90 backdrop-blur px-4 min-[768px]:px-6 min-[1200px]:px-12 py-3">
      <div className="flex items-center gap-2 min-[768px]:gap-4">
        <button type="button" className="inline-flex items-center justify-center p-2 text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand min-[992px]:hidden" onClick={() => setAdminSidebarOpen(true)} aria-label="Open menu">
          <Icon name="menu" size={20} />
        </button>

        <form className="hidden min-[768px]:block w-full max-w-md" role="search" action="/admin/orders">
          <label htmlFor="dashboardSearch" className="sr-only">Search orders, products, customers</label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted"><Icon name="search" size={16} /></span>
            <input type="search" className="h-10 w-full border border-brand/10 bg-brand-background/70 pl-10 pr-3 text-sm text-brand outline-none transition-colors placeholder:text-brand-muted/70 focus:border-brand focus:bg-white" id="dashboardSearch" name="q" placeholder="Search orders, products, customers..." />
          </div>
        </form>

        <div className="flex items-center gap-1 min-[768px]:gap-2 ms-auto">
          <span className="hidden min-[1200px]:inline-flex items-center gap-2 whitespace-nowrap text-sm text-brand-muted me-2">
            <Icon name="calendar" size={16} /> Mon, Nov 23, 2026
          </span>

          <div className="group relative">
            <button type="button" className="inline-flex h-10 items-center justify-center gap-2 bg-brand px-4 text-xs font-medium tracking-[0.12em] uppercase text-white transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" data-bs-toggle="dropdown" aria-expanded="false">
              <Icon name="plus" size={16} /> <span className="hidden min-[576px]:inline">Create</span>
            </button>
            <ul className="absolute right-0 top-full z-50 hidden min-w-48 border border-brand/10 bg-white p-2 text-brand shadow-sm group-hover:block focus-within:block">
              <li><a className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand" href="/admin/product-edit"><Icon name="package" size={16} /> New product</a></li>
              <li><a className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand" href="/admin/categories"><Icon name="layers" size={16} /> New category</a></li>
              <li><a className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand" href="/admin/marketing"><Icon name="tag" size={16} /> New coupon</a></li>
              <li><a className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand" href="/admin/team"><Icon name="user-plus" size={16} /> Invite member</a></li>
            </ul>
          </div>

          <div className="group relative">
            <button type="button" className="relative inline-flex items-center justify-center p-2 text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false" aria-label="Notifications, 4 unread">
              <Icon name="bell" size={20} />
              <span className="dashboard-dot absolute top-0 right-0 mt-2 me-2 rounded-full border-2 border-white bg-accent" aria-hidden="true" />
            </button>
            <div className="absolute right-0 top-full z-50 hidden border border-brand/10 bg-white text-brand shadow-sm group-hover:block focus-within:block dashboard-notifications">
              <div className="flex items-center justify-between px-4 py-3 border-b border-brand/10">
                <p className="font-display text-lg mb-0">Notifications</p>
                <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-accent/10 text-accent">4 new</span>
              </div>
              <ul className="list-none p-0 mb-0">
                {NOTIFICATIONS.map((item) => (
                  <li key={item.title}>
                    <a href="#" className="flex w-full gap-4 px-4 py-3 text-sm text-brand whitespace-normal transition-colors hover:bg-brand-light/60">
                      <span className={`inline-flex shrink-0 p-2 ${adminColorClasses(item.color)}`}><Icon name={item.icon} size={16} /></span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium">{item.title}</span>
                        <span className="block text-xs text-brand-muted">{item.meta}</span>
                        <span className="block text-xs text-brand-muted/70">{item.time}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <a href="#" className="block text-center text-xs font-medium tracking-[0.12em] uppercase text-brand border-t border-brand/10 py-3 no-underline transition-colors hover:bg-brand-light/60">View all notifications</a>
            </div>
          </div>

          <div className="group relative">
            <button type="button" className="inline-flex items-center justify-center gap-2 p-1 text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Account menu">
              <Avatar name={ADMIN_NAME} color="primary" />
              <span className="hidden min-[1200px]:inline whitespace-nowrap text-sm font-medium">{ADMIN_NAME}</span>
              <span className="hidden min-[1200px]:inline"><Icon name="chevron-down" size={16} /></span>
            </button>
            <ul className="absolute right-0 top-full z-50 hidden min-w-48 border border-brand/10 bg-white p-2 text-brand shadow-sm group-hover:block focus-within:block">
              <li><a className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand" href="/admin/settings"><Icon name="user" size={16} /> My profile</a></li>
              <li><a className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand" href="/admin/settings"><Icon name="settings" size={16} /> Settings</a></li>
              <li><a className="flex w-full items-center gap-2 px-3 py-2 text-sm text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand" href="/"><Icon name="external-link" size={16} /> View storefront</a></li>
              <li><hr className="my-1 border-t border-brand/10" /></li>
              <li><a className="flex w-full items-center gap-2 px-3 py-2 text-sm text-danger transition-colors hover:bg-danger/5" href="/admin/login"><Icon name="logout" size={16} /> Log out</a></li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-brand/10 px-4 min-[1200px]:px-12 py-4 flex flex-wrap justify-between gap-2 text-xs text-brand-muted">
      <p className="mb-0">© 2026 Northwind Admin. All rights reserved.</p>
      <ul className="flex list-none flex-wrap p-0 mb-0">
        <li className="inline-block mr-2"><a href="/" className="text-brand-muted transition-colors hover:text-brand no-underline">Storefront</a></li>
        <li className="inline-block mr-2"><a href="/terms" className="text-brand-muted transition-colors hover:text-brand no-underline">Terms</a></li>
        <li className="inline-block mr-2"><a href="/privacy-policy" className="text-brand-muted transition-colors hover:text-brand no-underline">Privacy</a></li>
      </ul>
    </footer>
  );
}

function SettingsHeader() {
  return (
    <PageHeading
      title="Settings"
      subtitle="Store details, shipping, payments and notifications"
      crumbs={[
        { label: 'Dashboard', url: '/admin/dashboard' },
        { label: 'Settings' }
      ]}
    />
  );
}

function SettingsNav({ activeSection, onSelect }) {
  return (
    <nav className="min-w-0 border border-brand/10 bg-white text-brand dash-sticky" aria-label="Settings sections">
      <div className="overflow-hidden border border-brand/10 divide-y divide-brand/10 divide-y-0 border-0" role="tablist" aria-orientation="vertical">
        {SETTINGS_TABS.map((tab) => (
          <button type="button" className={`w-full px-4 py-3 text-left transition-colors flex items-center gap-4 py-3${activeSection === tab.id ? ' bg-brand text-white' : ' hover:bg-brand-light/30'}`} id={`${tab.id}SettingsTab`} role="tab" aria-controls={`${tab.id}Settings`} aria-selected={activeSection === tab.id} onClick={() => onSelect(tab.id)} key={tab.id}>
            <span className={`inline-flex shrink-0 p-2 ${activeSection === tab.id ? 'bg-white/10 text-white' : 'bg-primary/10 text-brand'}`}><Icon name={tab.icon} size={16} /></span>
            <span>
              <span className="block font-semibold">{tab.label}</span>
              <span className="block text-sm opacity-75">{tab.description}</span>
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}

function GeneralSettings() {
  return (
    <section className="block" id="generalSettings" role="tabpanel" aria-labelledby="generalSettingsTab" tabIndex="0">
      <form className="min-w-0 border border-brand/10 bg-white text-brand" action="/admin/settings" method="post">
        <PanelHeader title="Store details" subtitle="Shown on invoices, emails and the storefront" id="generalSettingsTitle" />

        <div className="p-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 min-[768px]:col-span-6">
              <label htmlFor="storeName" className="mb-1.5 block text-sm font-medium text-brand">Store name</label>
              <input type="text" className="w-full border border-brand/15 bg-white px-3 py-2 text-brand placeholder:text-brand-muted/50 focus:border-brand outline-none" id="storeName" name="store_name" defaultValue="Northwind" required />
            </div>
            <div className="col-span-12 min-[768px]:col-span-6">
              <label htmlFor="storeEmail" className="mb-1.5 block text-sm font-medium text-brand">Contact email</label>
              <input type="email" className="w-full border border-brand/15 bg-white px-3 py-2 text-brand placeholder:text-brand-muted/50 focus:border-brand outline-none" id="storeEmail" name="store_email" defaultValue="hello@example.com" required />
            </div>
            <div className="col-span-12 min-[768px]:col-span-6">
              <label htmlFor="storePhone" className="mb-1.5 block text-sm font-medium text-brand">Phone</label>
              <input type="tel" className="w-full border border-brand/15 bg-white px-3 py-2 text-brand placeholder:text-brand-muted/50 focus:border-brand outline-none" id="storePhone" name="store_phone" defaultValue="+40 721 000 000" />
            </div>
            <div className="col-span-12 min-[768px]:col-span-6">
              <label htmlFor="storeVat" className="mb-1.5 block text-sm font-medium text-brand">VAT number</label>
              <input type="text" className="w-full border border-brand/15 bg-white px-3 py-2 text-brand placeholder:text-brand-muted/50 focus:border-brand outline-none" id="storeVat" name="store_vat" defaultValue="RO00000000" />
            </div>
            <div className="col-span-12">
              <label htmlFor="storeAddress" className="mb-1.5 block text-sm font-medium text-brand">Business address</label>
              <input type="text" className="w-full border border-brand/15 bg-white px-3 py-2 text-brand placeholder:text-brand-muted/50 focus:border-brand outline-none" id="storeAddress" name="store_address" defaultValue="Str. Exemplu 1, 010101 Bucharest, Romania" />
            </div>
            <div className="col-span-12 min-[1200px]:col-span-4">
              <label htmlFor="storeCurrency" className="mb-1.5 block text-sm font-medium text-brand">Currency</label>
              <div className="relative">
                <select className="w-full appearance-none border border-brand/15 bg-white py-2 pl-3 pr-10 text-brand outline-none transition-colors focus:border-brand" id="storeCurrency" name="currency" defaultValue="USD">
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="RON">RON (lei)</option>
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted"><Icon name="chevron-down" size={16} /></span>
              </div>
            </div>
            <div className="col-span-12 min-[1200px]:col-span-4">
              <label htmlFor="storeTimezone" className="mb-1.5 block text-sm font-medium text-brand">Timezone</label>
              <div className="relative">
                <select className="w-full appearance-none border border-brand/15 bg-white py-2 pl-3 pr-10 text-brand outline-none transition-colors focus:border-brand" id="storeTimezone" name="timezone" defaultValue="Europe/Bucharest">
                  <option value="Europe/Bucharest">Europe/Bucharest</option>
                  <option value="Europe/London">Europe/London</option>
                  <option value="UTC">UTC</option>
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted"><Icon name="chevron-down" size={16} /></span>
              </div>
            </div>
            <div className="col-span-12 min-[1200px]:col-span-4">
              <label htmlFor="storeLanguage" className="mb-1.5 block text-sm font-medium text-brand">Admin language</label>
              <div className="relative">
                <select className="w-full appearance-none border border-brand/15 bg-white py-2 pl-3 pr-10 text-brand outline-none transition-colors focus:border-brand" id="storeLanguage" name="language" defaultValue="en">
                  <option value="en">English</option>
                  <option value="ro">Romanian</option>
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted"><Icon name="chevron-down" size={16} /></span>
              </div>
            </div>
            <div className="col-span-12">
              <div className="flex items-center gap-2 flex items-center">
                <input className="h-4 w-4 accent-brand" type="checkbox" role="switch" id="storeMaintenance" name="maintenance" />
                <label className="text-sm text-brand" htmlFor="storeMaintenance">Maintenance mode (storefront shows a “back soon” page)</label>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-brand/10 px-4 py-3 bg-transparent py-4 text-right">
          <button type="submit" className="tracking-[0.12em] uppercase text-xs inline-flex items-center justify-center gap-2 border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border-brand bg-brand px-5 py-3 text-white hover:bg-brand/90">Save changes</button>
        </div>
      </form>
    </section>
  );
}

function ShippingSettings() {
  return (
    <section id="shippingSettings" role="tabpanel" aria-labelledby="shippingSettingsTab" tabIndex="0">
      <div className="min-w-0 border border-brand/10 bg-white text-brand mb-6">
        <PanelHeader title="Shipping zones" subtitle="Where you ship and how much it costs" id="shippingZonesTitle">
          <button type="button" className="tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5 text-xs border border-brand/15 text-brand hover:bg-brand-light/60 inline-flex items-center gap-1"><Icon name="plus" size={14} /> Add zone</button>
        </PanelHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm dash-table align-middle mb-0 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium [&_td]:px-5 [&_td]:py-4 [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0">
            <caption className="sr-only">Shipping zones</caption>
            <thead className="border-b border-brand/10 text-xs text-brand-muted whitespace-nowrap">
              <tr>
                <th scope="col">Zone</th>
                <th scope="col" className="hidden min-[768px]:table-cell">Methods</th>
                <th scope="col">Rate</th>
                <th scope="col" className="hidden min-[768px]:table-cell">Free shipping</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {SHIPPING_ZONES.map((zone) => (
                <tr className="transition-colors hover:bg-brand-background/70" key={zone.name}>
                  <th scope="row" className="font-semibold">{zone.name}</th>
                  <td className="hidden min-[768px]:table-cell text-sm text-brand-muted min-w-48">{zone.methods}</td>
                  <td className="text-sm whitespace-nowrap">{zone.rate}</td>
                  <td className="hidden min-[768px]:table-cell text-sm whitespace-nowrap">{zone.free}</td>
                  <td><StatusBadge status={zone.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <form className="min-w-0 border border-brand/10 bg-white text-brand" action="/admin/settings" method="post">
        <PanelHeader title="Production time" subtitle="Added to the delivery estimate shown at checkout" id="productionTimeTitle" />
        <div className="p-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 min-[768px]:col-span-6">
              <label htmlFor="productionDays" className="mb-1.5 block text-sm font-medium text-brand">Personalized products</label>
              <div className="flex">
                <input type="number" className="w-full border border-brand/15 bg-white px-3 py-2 text-brand placeholder:text-brand-muted/50 focus:border-brand outline-none" id="productionDays" name="production_days" defaultValue="2" min="0" max="30" />
                <span className="inline-flex items-center border border-brand/15 bg-brand-light/30 px-3 py-2 text-sm text-brand-muted">business days</span>
              </div>
            </div>
            <div className="col-span-12 min-[768px]:col-span-6">
              <label htmlFor="cutoffTime" className="mb-1.5 block text-sm font-medium text-brand">Same-day production cut-off</label>
              <input type="time" className="w-full border border-brand/15 bg-white px-3 py-2 text-brand placeholder:text-brand-muted/50 focus:border-brand outline-none" id="cutoffTime" name="cutoff_time" defaultValue="12:00" />
            </div>
          </div>
        </div>
        <div className="border-t border-brand/10 px-4 py-3 bg-transparent py-4 text-right">
          <button type="submit" className="tracking-[0.12em] uppercase text-xs inline-flex items-center justify-center gap-2 border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border-brand bg-brand px-5 py-3 text-white hover:bg-brand/90">Save changes</button>
        </div>
      </form>
    </section>
  );
}

function PaymentSettings() {
  return (
    <section id="paymentsSettings" role="tabpanel" aria-labelledby="paymentsSettingsTab" tabIndex="0">
      <form className="min-w-0 border border-brand/10 bg-white text-brand" action="/admin/settings" method="post">
        <PanelHeader title="Payment methods" subtitle="Methods offered at checkout" id="paymentMethodsTitle" />

        <ul className="overflow-hidden border border-brand/10 divide-y divide-brand/10 divide-y-0 border-0">
          {PAYMENT_PROVIDERS.map((provider, index) => (
            <li className="px-4 py-3 flex items-center gap-4 py-4" key={provider.name}>
              <span className={`inline-flex shrink-0 p-2 ${adminColorClasses(provider.color)}`}><Icon name={provider.icon} size={18} /></span>
              <div className="grow min-w-0">
                <p className="font-semibold mb-0">{provider.name}</p>
                <p className="text-sm text-brand-muted mb-0">{provider.description}</p>
              </div>
              <span className="hidden min-[576px]:inline"><StatusBadge status={provider.status} /></span>
              <div className="flex items-center gap-2 flex items-center mb-0">
                <input className="h-4 w-4 accent-brand" type="checkbox" role="switch" id={`paymentProvider${index + 1}`} name="providers[]" value={provider.name.toLowerCase()} defaultChecked={provider.enabled} />
                <label className="text-sm text-brand sr-only" htmlFor={`paymentProvider${index + 1}`}>Enable {provider.name}</label>
              </div>
            </li>
          ))}
        </ul>

        <div className="border-t border-brand/10 px-4 py-3 bg-transparent py-4 text-right">
          <button type="submit" className="tracking-[0.12em] uppercase text-xs inline-flex items-center justify-center gap-2 border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border-brand bg-brand px-5 py-3 text-white hover:bg-brand/90">Save changes</button>
        </div>
      </form>
    </section>
  );
}

function NotificationSettings() {
  return (
    <section id="notificationsSettings" role="tabpanel" aria-labelledby="notificationsSettingsTab" tabIndex="0">
      <form className="min-w-0 border border-brand/10 bg-white text-brand" action="/admin/settings" method="post">
        <PanelHeader title="Admin notifications" subtitle="Choose how you hear about store events" id="notificationSettingsTitle" />

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm dash-table align-middle mb-0 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium [&_td]:px-5 [&_td]:py-4 [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0">
            <caption className="sr-only">Notification channels per event</caption>
            <thead className="border-b border-brand/10 text-xs text-brand-muted whitespace-nowrap">
              <tr>
                <th scope="col">Event</th>
                <th scope="col" className="text-center">Email</th>
                <th scope="col" className="text-center">In-app</th>
              </tr>
            </thead>
            <tbody>
              {NOTIFICATION_EVENTS.map((event) => (
                <tr className="transition-colors hover:bg-brand-background/70" key={event.key}>
                  <th scope="row" className="font-normal">{event.label}</th>
                  <td className="text-center">
                    <div className="flex items-center gap-2 flex items-center inline-block mb-0">
                      <input className="h-4 w-4 accent-brand" type="checkbox" role="switch" id={`${event.key}Email`} name={`email[${event.key}]`} defaultChecked={event.email} />
                      <label className="text-sm text-brand sr-only" htmlFor={`${event.key}Email`}>Email for {event.label}</label>
                    </div>
                  </td>
                  <td className="text-center">
                    <div className="flex items-center gap-2 flex items-center inline-block mb-0">
                      <input className="h-4 w-4 accent-brand" type="checkbox" role="switch" id={`${event.key}App`} name={`app[${event.key}]`} defaultChecked={event.app} />
                      <label className="text-sm text-brand sr-only" htmlFor={`${event.key}App`}>In-app alert for {event.label}</label>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-brand/10 px-4 py-3 bg-transparent py-4 text-right">
          <button type="submit" className="tracking-[0.12em] uppercase text-xs inline-flex items-center justify-center gap-2 border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border-brand bg-brand px-5 py-3 text-white hover:bg-brand/90">Save changes</button>
        </div>
      </form>
    </section>
  );
}

export default function AdminSettings() {
  const [activeSection, setActiveSection] = useState('general');

  useEffect(() => {
    document.title = 'Settings | Northwind Admin';
  }, []);

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 absolute top-0 left-0 m-2 inline-flex items-center bg-brand px-4 py-2 text-xs font-medium text-white z-30" href="#dashboard-content">Skip to content</a>

      <div className="flex min-h-screen overflow-x-clip" data-dashboard="">
        <Sidebar activeNav="settings" />

        <div className="flex flex-col grow min-w-0">
          <Topbar />

          <main id="dashboard-content" className="grow w-full max-w-[1600px] mx-auto text-brand px-4 py-6 min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8">
            <SettingsHeader />

            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 min-[992px]:col-span-4 col-span-12 min-[1200px]:col-span-3">
                <SettingsNav activeSection={activeSection} onSelect={setActiveSection} />
              </div>
              <div className="col-span-12 min-[992px]:col-span-8 col-span-12 min-[1200px]:col-span-9">
                <div className="min-w-0">
                  {activeSection === 'general' && <GeneralSettings />}
                  {activeSection === 'shipping' && <ShippingSettings />}
                  {activeSection === 'payments' && <PaymentSettings />}
                  {activeSection === 'notifications' && <NotificationSettings />}
                </div>
              </div>
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}
