import { setAdminSidebarOpen, adminColorClasses, adminAspectClass } from '../../lib/adminStyles';
import React, { useEffect, useRef } from 'react';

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

const ORDER_ITEMS = [
  { name: 'Custom Name T-Shirt', variant: 'Navy / M', sku: 'NW-TS-101', qty: 1, price: '24.90', total: '24.90', personalization: 'Text + Image' },
  { name: 'Photo Mug 330ml', variant: 'White', sku: 'NW-MG-204', qty: 2, price: '14.90', total: '29.80', personalization: 'Image' },
  { name: 'Embroidered Cap', variant: 'Black', sku: 'NW-CP-133', qty: 1, price: '21.90', total: '21.90', personalization: 'Text' }
];

const DESIGNS = [
  { product: 'Custom Name T-Shirt', status: 'In review', text: 'Team Maria 2026', font: 'Bricolage Grotesque', image: 'team-logo.png (1.2 MB)', position: 'x 50%, y 38%' },
  { product: 'Photo Mug 330ml', status: 'Approved', text: '', font: '', image: 'family-photo.jpg (3.4 MB)', position: 'x 50%, y 50%' },
  { product: 'Embroidered Cap', status: 'Needs changes', text: 'MARIA', font: 'Inter', image: '', position: 'x 50%, y 46%' }
];

const TIMELINE_EVENTS = [
  { icon: 'printer', color: 'primary', title: 'Sent to production', text: 'Mug design approved and queued for printing.', time: 'Nov 23, 10:02' },
  { icon: 'palette', color: 'accent', title: 'Changes requested', text: 'Cap text is too long for embroidery; customer notified by email.', time: 'Nov 23, 09:48' },
  { icon: 'credit-card', color: 'success', title: 'Payment captured', text: '$86.70 paid by Visa ending 4242.', time: 'Nov 23, 09:14' },
  { icon: 'cart', color: 'info', title: 'Order placed', text: 'Placed by Maria Ionescu on the online store.', time: 'Nov 23, 09:14' }
];

const ICON_PATHS = {
  'activity': <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
  'alert-triangle': <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>,
  'archive': <><polyline points="21 8 21 21 3 21 3 8" /><rect x="1" y="3" width="22" height="5" /><line x1="10" y1="12" x2="14" y2="12" /></>,
  'bell': <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></>,
  'calendar': <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
  'cart': <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>,
  'check': <polyline points="20 6 9 17 4 12" />,
  'chevron-down': <polyline points="6 9 12 15 18 9" />,
  'credit-card': <><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></>,
  'dashboard': <><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></>,
  'download': <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></>,
  'external-link': <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>,
  'file-text': <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></>,
  'layers': <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>,
  'logout': <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
  'mail': <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>,
  'megaphone': <><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></>,
  'menu': <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>,
  'message': <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  'package': <><line x1="16.5" y1="9.4" x2="7.5" y2="4.21" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>,
  'palette': <><circle cx="13.5" cy="6.5" r="1.5" /><circle cx="17.5" cy="10.5" r="1.5" /><circle cx="8.5" cy="7.5" r="1.5" /><circle cx="6.5" cy="12.5" r="1.5" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.75 1.5-1.66 0-.43-.17-.83-.44-1.12-.28-.29-.44-.68-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z" /></>,
  'phone': <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
  'plus': <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>,
  'printer': <><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></>,
  'refresh': <><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></>,
  'search': <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
  'settings': <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>,
  'shield': <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  'tag': <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>,
  'truck': <><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>,
  'user': <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
  'user-plus': <><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></>,
  'users': <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>
};

/* Helper components */

function Icon({ name, size = 20, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICON_PATHS[name] || null}
    </svg>
  );
}

function StatusBadge({ status }) {
  const color = STATUS_COLORS[status] || 'secondary';

  return <span className={'inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full ' + adminColorClasses(color)}>{status}</span>;
}

function Avatar({ name, color = 'primary', size = '' }) {
  const initials = (name || '').split(' ').slice(0, 2).map((part) => part.charAt(0)).join('');
  const sizeClass = size ? ' dash-avatar-' + size : '';

  return (
    <span className={'dash-avatar' + sizeClass + ' inline-flex items-center justify-center shrink-0 rounded-full font-bold uppercase ' + adminColorClasses(color)} aria-hidden="true">{initials}</span>
  );
}

function ImagePlaceholder({ label, ratio = '1x1', className = '' }) {
  return (
    <div className={adminAspectClass(ratio) + ' bg-slate-100 rounded-lg overflow-hidden ' + className}>
      <div className="flex items-center justify-center text-slate-400 text-sm text-center p-2" role="img" aria-label={label}>{label}</div>
    </div>
  );
}

function PageHeading({ title, subtitle, crumbs = [], children }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-sm mb-1">
              {crumbs.map((crumb) => (crumb.url ? (
                <li className="text-slate-500" key={crumb.label}><a href={crumb.url} className="text-slate-600 hover:text-slate-900 no-underline">{crumb.label}</a></li>
              ) : (
                <li className="text-slate-900 font-medium" aria-current="page" key={crumb.label}>{crumb.label}</li>
              )))}
            </ol>
          </nav>
        )}
        <h1 className="text-xl font-semibold mb-1">{title}</h1>
        {subtitle && <p className="text-slate-500 mb-0">{subtitle}</p>}
      </div>
      {children && (
        <div className="flex flex-wrap gap-2">{children}</div>
      )}
    </div>
  );
}

function PanelHeader({ title, subtitle, id, children }) {
  return (
    <div className="border-b border-slate-200 px-4 py-3 bg-transparent py-4 flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 className="text-sm font-semibold mb-0" id={id || undefined}>{title}</h2>
        {subtitle && <p className="text-sm text-slate-500 mb-0">{subtitle}</p>}
      </div>
      {children && (
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      )}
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

    barRef.current.style.width = Math.min(Math.max(number, 0), 100) + '%';
  }, [value]);

  return (
    <div className={'h-2 w-full overflow-hidden rounded-full bg-slate-200 ' + className} role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin="0" aria-valuemax="100">
      <div className={'h-full rounded-full transition-all rounded-full ' + adminColorClasses(color, 'solid')} ref={barRef} />
    </div>
  );
}

/* Layout */

function Sidebar({ activeNav }) {
  return (
    <aside className="dashboard-sidebar fixed inset-y-0 left-0 z-40 h-screen min-[992px]:sticky min-[992px]:top-0 self-start shrink-0" tabIndex="-1" id="dashboardSidebar" aria-labelledby="dashboardSidebarLabel" data-bs-theme="dark">
      <div className="dashboard-sidebar-inner flex flex-col h-full overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <a href="/admin/dashboard" className="text-lg font-semibold no-underline inline-flex items-center gap-2 text-white m-0 p-0" id="dashboardSidebarLabel">
            <span className="dashboard-brand-mark inline-flex items-center justify-center rounded-lg" aria-hidden="true">N</span>
            <span>Northwind<span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full bg-warning bg-white/10 text-warning uppercase align-middle ms-2">Admin</span></span>
          </a>
          <button type="button" className="inline-flex items-center justify-center rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 after:content-['×'] after:text-xl after:leading-none min-[992px]:hidden" onClick={() => setAdminSidebarOpen(false)} aria-label="Close menu" />
        </div>

        <nav className="grow px-4 pb-4" aria-label="Dashboard">
          {NAV_GROUPS.map((group, groupIndex) => (
            <React.Fragment key={group.title}>
              <p className="text-sm font-semibold uppercase text-white/50 mx-4 mt-4 mb-2" id={'navGroup' + (groupIndex + 1)}>{group.title}</p>
              <ul className="flex gap-1 flex-col mb-4" aria-labelledby={'navGroup' + (groupIndex + 1)}>
                {group.items.map((item) => {
                  const isActive = item.key === activeNav;

                  return (
                    <li className="list-none" key={item.key}>
                      <a href={item.url} className={'flex items-center rounded-lg px-3 py-2 text-sm transition-colors flex items-center gap-4 rounded-lg py-2 px-4 mb-1 ' + (isActive ? 'bg-white/10 text-white' : 'text-white/75 hover:text-white')} aria-current={isActive ? 'page' : undefined}>
                        <Icon name={item.icon} size={18} />
                        <span className="grow">{item.label}</span>
                        {item.badge && <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full bg-accent text-white">{item.badge}</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </React.Fragment>
          ))}
        </nav>

        <div className="px-4 pb-6">
          <div className="dashboard-sidebar-promo text-white rounded-xl p-4 mb-4">
            <p className="font-semibold mb-1">Monthly goal</p>
            <p className="text-sm mb-2">$48.2k of $60k revenue reached</p>
            <ProgressBar value={80} color="warning" label="Monthly revenue goal" className="bg-white/25" />
          </div>

          <div className="flex items-center gap-2 px-2">
            <Avatar name={ADMIN_NAME} color="primary" />
            <div className="min-w-0 grow">
              <p className="text-sm font-semibold text-white truncate mb-0">{ADMIN_NAME}</p>
              <p className="text-sm text-white/50 truncate mb-0">{ADMIN_ROLE}</p>
            </div>
            <a href="/admin/login" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5 text-xs text-slate-100 text-white/50 hover:text-white p-1" aria-label="Log out"><Icon name="logout" size={18} /></a>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="dashboard-topbar sticky top-0 border-b border-slate-200 px-4 min-[768px]:px-6 min-[1200px]:px-12 py-4">
      <div className="flex items-center gap-2 min-[768px]:gap-4">
        <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 border-0 rounded-full inline-flex items-center justify-center p-2 min-[992px]:hidden" onClick={() => setAdminSidebarOpen(true)} aria-label="Open menu">
          <Icon name="menu" size={20} />
        </button>

        <form className="hidden min-[768px]:block col-span-12 min-[768px]:col-span-6 col-span-12 min-[1200px]:col-span-4" role="search" action="/admin/orders">
          <label htmlFor="dashboardSearch" className="sr-only">Search orders, products, customers</label>
          <div className="flex">
            <span className="inline-flex items-center border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-500 bg-white text-slate-500 rounded-s-full"><Icon name="search" size={16} /></span>
            <input type="search" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 border-s-0 rounded-e-full" id="dashboardSearch" name="q" placeholder="Search orders, products, customers..." />
          </div>
        </form>

        <div className="flex items-center gap-1 min-[768px]:gap-2 ms-auto">
          <span className="hidden min-[1200px]:inline-flex items-center gap-2 text-sm text-slate-500 me-2">
            <Icon name="calendar" size={16} /> Mon, Nov 23, 2026
          </span>

          <div className="group relative">
            <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/30 px-3 py-1.5 text-xs inline-flex items-center gap-1" data-bs-toggle="dropdown" aria-expanded="false">
              <Icon name="plus" size={16} /> <span className="hidden min-[576px]:inline">Create</span>
            </button>
            <ul className="absolute right-0 top-full z-50 hidden min-w-48 rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-lg group-hover:block focus-within:block right-0 shadow-md border-0">
              <li><a className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2" href="/admin/product-edit"><Icon name="package" size={16} /> New product</a></li>
              <li><a className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2" href="/admin/categories"><Icon name="layers" size={16} /> New category</a></li>
              <li><a className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2" href="/admin/marketing"><Icon name="tag" size={16} /> New coupon</a></li>
              <li><a className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2" href="/admin/team"><Icon name="user-plus" size={16} /> Invite member</a></li>
            </ul>
          </div>

          <div className="group relative">
            <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 border-0 rounded-full inline-flex items-center justify-center p-2 relative" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false" aria-label="Notifications, 4 unread">
              <Icon name="bell" size={20} />
              <span className="dashboard-dot absolute top-0 right-0 mt-2 me-2 p-1 bg-accent border border-slate-200 border-2 border-slate-200 rounded-full" aria-hidden="true" />
            </button>
            <div className="absolute right-0 top-full z-50 hidden min-w-48 rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-lg group-hover:block focus-within:block right-0 shadow-md border-0 p-0 dashboard-notifications">
              <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200">
                <p className="font-semibold mb-0">Notifications</p>
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full bg-accent/10 text-accent">4 new</span>
              </div>
              <ul className="list-none p-0 mb-0">
                {NOTIFICATIONS.map((item) => (
                  <li key={item.title}>
                    <a href="#" className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex gap-4 py-2 whitespace-normal">
                      <span className={'inline-flex shrink-0 rounded-lg p-2 ' + adminColorClasses(item.color)}><Icon name={item.icon} size={16} /></span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold">{item.title}</span>
                        <span className="block text-sm text-slate-500">{item.meta}</span>
                        <span className="block text-sm text-slate-400">{item.time}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <a href="#" className="block text-center text-sm font-semibold border-t border-slate-200 py-2 no-underline">View all notifications</a>
            </div>
          </div>

          <div className="group relative">
            <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 border-0 rounded-full inline-flex items-center justify-center p-2 gap-2 px-1" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Account menu">
              <Avatar name={ADMIN_NAME} color="primary" />
              <span className="hidden min-[1200px]:inline text-sm font-semibold">{ADMIN_NAME}</span>
              <span className="hidden min-[1200px]:inline"><Icon name="chevron-down" size={16} /></span>
            </button>
            <ul className="absolute right-0 top-full z-50 hidden min-w-48 rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-lg group-hover:block focus-within:block right-0 shadow-md border-0">
              <li><a className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2" href="/admin/settings"><Icon name="user" size={16} /> My profile</a></li>
              <li><a className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2" href="/admin/settings"><Icon name="settings" size={16} /> Settings</a></li>
              <li><a className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2" href="/"><Icon name="external-link" size={16} /> View storefront</a></li>
              <li><hr className="my-1 border-t border-slate-200" /></li>
              <li><a className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2 text-danger" href="/admin/login"><Icon name="logout" size={16} /> Log out</a></li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 px-4 min-[1200px]:px-12 py-4 flex flex-wrap justify-between gap-2 text-sm text-slate-500">
      <p className="mb-0">© 2026 Northwind Admin. All rights reserved.</p>
      <ul className="flex list-none flex-wrap p-0 mb-0">
        <li className="inline-block mr-2"><a href="/" className="text-slate-600 hover:text-slate-900 no-underline">Storefront</a></li>
        <li className="inline-block mr-2"><a href="/terms" className="text-slate-600 hover:text-slate-900 no-underline">Terms</a></li>
        <li className="inline-block mr-2"><a href="/privacy-policy" className="text-slate-600 hover:text-slate-900 no-underline">Privacy</a></li>
      </ul>
    </footer>
  );
}

/* Sections */

function OrderHeader() {
  return (
    <PageHeading
      title="Order #NW-10482"
      subtitle="Placed on Nov 23, 2026 at 09:14 · Online store"
      crumbs={[
        { label: 'Dashboard', url: '/admin/dashboard' },
        { label: 'Orders', url: '/admin/orders' },
        { label: '#NW-10482' }
      ]}
    >
      <StatusBadge status="Processing" />
      <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-300 text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-300 inline-flex items-center gap-2"><Icon name="printer" size={16} /> Print invoice</button>
      <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/30 inline-flex items-center gap-2"><Icon name="truck" size={16} /> Mark as shipped</button>
    </PageHeading>
  );
}

function OrderItems() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm" aria-labelledby="orderItemsTitle">
      <PanelHeader title="Items" subtitle="3 products, 4 units" id="orderItemsTitle" />

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm dash-table align-middle mb-0">
          <caption className="sr-only">Products in this order</caption>
          <thead className="bg-slate-50 uppercase text-sm whitespace-nowrap">
            <tr>
              <th scope="col">Product</th>
              <th scope="col" className="hidden min-[768px]:table-cell">Personalization</th>
              <th scope="col" className="text-right">Price</th>
              <th scope="col" className="text-right">Qty</th>
              <th scope="col" className="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {ORDER_ITEMS.map((item) => (
              <tr key={item.sku}>
                <td>
                  <div className="flex items-center gap-4">
                    <div className="dash-thumb shrink-0"><ImagePlaceholder label={item.name} ratio="1x1" /></div>
                    <div className="min-w-0">
                      <p className="font-semibold mb-0">{item.name}</p>
                      <p className="text-sm text-slate-500 mb-0">{item.variant} · {item.sku}</p>
                    </div>
                  </div>
                </td>
                <td className="hidden min-[768px]:table-cell text-sm text-slate-500">{item.personalization}</td>
                <td className="text-right">${item.price}</td>
                <td className="text-right">{item.qty}</td>
                <td className="text-right font-semibold">${item.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function OrderPersonalization() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm" aria-labelledby="orderDesignsTitle">
      <PanelHeader title="Customer designs" subtitle="Check every design before it goes to production" id="orderDesignsTitle" />

      <div className="p-4">
        <div className="grid grid-cols-12 gap-4">
          {DESIGNS.map((design) => (
            <div className="col-span-12 min-[768px]:col-span-4" key={design.product}>
              <article className="border border-slate-200 rounded-lg h-full flex flex-col overflow-hidden">
                <ImagePlaceholder label={design.product + ' design preview'} ratio="4x3" className="rounded-none" />
                <div className="p-4 flex flex-col grow">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-sm font-semibold mb-0">{design.product}</h3>
                    <StatusBadge status={design.status} />
                  </div>
                  <dl className="grid grid-cols-12 gap-0 text-sm mb-4">
                    {design.text && (
                      <>
                        <dt className="col-span-4 font-semibold text-slate-500">Text</dt><dd className="col-span-8 mb-1">“{design.text}”</dd>
                        <dt className="col-span-4 font-semibold text-slate-500">Font</dt><dd className="col-span-8 mb-1">{design.font}</dd>
                      </>
                    )}
                    {design.image && (
                      <>
                        <dt className="col-span-4 font-semibold text-slate-500">Image</dt><dd className="col-span-8 mb-1 break-all">{design.image}</dd>
                      </>
                    )}
                    <dt className="col-span-4 font-semibold text-slate-500">Position</dt><dd className="col-span-8 mb-0">{design.position}</dd>
                  </dl>
                  <div className="flex gap-2 mt-auto">
                    <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5 text-xs bg-success text-white hover:bg-success/90 grow inline-flex items-center justify-center gap-1"><Icon name="check" size={14} /> Approve</button>
                    <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5 text-xs border border-slate-300 text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-300" aria-label={'Download ' + design.product + ' print file'}><Icon name="download" size={14} /></button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OrderTimeline() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm" aria-labelledby="orderTimelineTitle">
      <PanelHeader title="Timeline" subtitle="Order history and internal notes" id="orderTimelineTitle" />

      <div className="p-4">
        <form className="flex gap-2 mb-6" action="#">
          <label htmlFor="orderNote" className="sr-only">Add an internal note</label>
          <input type="text" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" id="orderNote" name="note" placeholder="Add an internal note..." />
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/30">Post</button>
        </form>

        <ul className="list-none p-0 mb-0">
          {TIMELINE_EVENTS.map((event) => (
            <li className="dash-timeline-item relative flex gap-4 pb-4" key={event.title}>
              <span className={'inline-flex shrink-0 rounded-lg p-2 ' + adminColorClasses(event.color)}><Icon name={event.icon} size={14} /></span>
              <div>
                <p className="text-sm font-semibold mb-0">{event.title}</p>
                <p className="text-sm text-slate-500 mb-0">{event.text}</p>
                <p className="text-sm text-slate-400 mb-0">{event.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CustomerCard() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm" aria-labelledby="orderCustomerTitle">
      <PanelHeader title="Customer" id="orderCustomerTitle">
        <a href="/admin/customer-detail" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5 text-xs border-0 bg-transparent text-primary underline-offset-4 hover:underline no-underline px-0">View profile</a>
      </PanelHeader>

      <div className="p-4">
        <div className="flex items-center gap-4 mb-4">
          <Avatar name="Maria Ionescu" color="primary" size="lg" />
          <div>
            <p className="font-semibold mb-0">Maria Ionescu</p>
            <p className="text-sm text-slate-500 mb-1">18 orders · $1,284.50 spent</p>
            <StatusBadge status="VIP" />
          </div>
        </div>

        <ul className="list-none p-0 grid gap-2 text-sm mb-6">
          <li className="flex items-center gap-2"><Icon name="mail" size={16} className="text-slate-500" /> <a href="mailto:maria.ionescu@example.com" className="break-all">maria.ionescu@example.com</a></li>
          <li className="flex items-center gap-2"><Icon name="phone" size={16} className="text-slate-500" /> +40 721 000 111</li>
        </ul>

        <h3 className="text-sm font-semibold">Shipping address</h3>
        <address className="text-sm text-slate-500 mb-6">
          Maria Ionescu<br />
          Str. Exemplu 12, Ap. 4<br />
          010101 Bucharest, Romania
        </address>

        <h3 className="text-sm font-semibold">Delivery</h3>
        <p className="text-sm text-slate-500 mb-0 flex items-center gap-2"><Icon name="truck" size={16} /> Express courier · 1–2 business days</p>
      </div>
    </section>
  );
}

function PaymentSummary() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm" aria-labelledby="orderPaymentTitle">
      <PanelHeader title="Payment" id="orderPaymentTitle">
        <StatusBadge status="Paid" />
      </PanelHeader>

      <div className="p-4">
        <dl className="text-sm mb-4">
          <div className="flex justify-between gap-4 py-1"><dt className="font-normal text-slate-500">Subtotal (4 items)</dt><dd className="font-semibold mb-0">$76.60</dd></div>
          <div className="flex justify-between gap-4 py-1"><dt className="font-normal text-slate-500">Personalization fee</dt><dd className="font-semibold mb-0">$6.00</dd></div>
          <div className="flex justify-between gap-4 py-1"><dt className="font-normal text-slate-500">Shipping</dt><dd className="font-semibold mb-0">$9.90</dd></div>
          <div className="flex justify-between gap-4 py-1"><dt className="font-normal text-slate-500">Discount <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full bg-accent/10 text-accent">WELCOME10</span></dt><dd className="font-semibold text-success mb-0">−$5.80</dd></div>
          <div className="flex justify-between gap-4 border-t border-slate-200 mt-2 pt-2 text-xl font-bold"><dt>Total</dt><dd className="mb-0">$86.70</dd></div>
        </dl>

        <div className="flex items-center gap-4 rounded-lg bg-slate-50 p-4">
          <span className="inline-flex shrink-0 rounded-lg p-2 bg-primary/10 text-primary"><Icon name="credit-card" size={16} /></span>
          <div className="text-sm">
            <p className="font-semibold mb-0">Visa ending 4242</p>
            <p className="text-slate-500 mb-0">Captured Nov 23, 09:14</p>
          </div>
        </div>

        <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-danger text-danger hover:bg-danger/10 focus-visible:ring-danger/30 w-full mt-4 inline-flex items-center justify-center gap-2"><Icon name="refresh" size={16} /> Issue refund</button>
      </div>
    </section>
  );
}

export default function AdminOrderDetail() {
  useEffect(() => {
    document.title = 'Order #NW-10482 | Northwind Admin';
  }, []);

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 absolute top-0 left-0 m-2 inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/30 px-3 py-1.5 text-xs z-30" href="#dashboard-content">Skip to content</a>

      <div className="flex min-h-screen overflow-x-clip" data-dashboard="">
        <Sidebar activeNav="orders" />

        <div className="flex flex-col grow min-w-0">
          <Topbar />

          <main id="dashboard-content" className="grow px-4 py-6 min-[768px]:px-6 min-[1200px]:px-12">
            <OrderHeader />

            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 min-[1200px]:col-span-8 grid gap-6 content-start">
                <OrderItems />
                <OrderPersonalization />
                <OrderTimeline />
              </div>
              <div className="col-span-12 min-[1200px]:col-span-4 grid gap-6 content-start">
                <CustomerCard />
                <PaymentSummary />
              </div>
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}
