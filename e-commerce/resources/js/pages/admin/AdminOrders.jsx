import { setAdminSidebarOpen, adminColorClasses } from '../../lib/adminStyles';
import React, { useEffect, useMemo, useRef, useState } from 'react';

const ADMIN_NAME = 'Andreea Pop';
const ADMIN_ROLE = 'Store manager';

const PALETTE = {
  primary: '#2C332F',
  secondary: '#505655',
  success: '#3F7D5A',
  info: '#4F6D7A',
  warning: '#C8963E',
  danger: '#B04A3F',
  accent: '#3F5147',
  dark: '#252525',
  border: '#D9D5D5',
  track: '#E5E1E1'
};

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

const ORDERS = [
  { id: 'NW-10482', customer: 'Maria Ionescu', email: 'maria.ionescu@example.com', date: 'Nov 23, 2026', items: 3, total: '86.70', payment: 'Card', status: 'Processing', personalization: 'Text + Image', color: 'primary' },
  { id: 'NW-10481', customer: 'Alex Popescu', email: 'alex.popescu@example.com', date: 'Nov 23, 2026', items: 1, total: '44.90', payment: 'PayPal', status: 'Pending', personalization: 'Text', color: 'accent' },
  { id: 'NW-10480', customer: 'Elena Dumitru', email: 'elena.dumitru@example.com', date: 'Nov 22, 2026', items: 2, total: '39.80', payment: 'Card', status: 'Shipped', personalization: 'Image', color: 'info' },
  { id: 'NW-10479', customer: 'Radu Stan', email: 'radu.stan@example.com', date: 'Nov 22, 2026', items: 5, total: '132.40', payment: 'Apple Pay', status: 'Delivered', personalization: 'Text + Image', color: 'success' },
  { id: 'NW-10478', customer: 'Ioana Marin', email: 'ioana.marin@example.com', date: 'Nov 21, 2026', items: 1, total: '24.90', payment: 'Card', status: 'Cancelled', personalization: 'Text', color: 'warning' },
  { id: 'NW-10477', customer: 'Mihai Georgescu', email: 'mihai.georgescu@example.com', date: 'Nov 21, 2026', items: 2, total: '66.80', payment: 'Cash on delivery', status: 'Delivered', personalization: 'Image', color: 'danger' },
  { id: 'NW-10476', customer: 'Ana Constantin', email: 'ana.constantin@example.com', date: 'Nov 20, 2026', items: 4, total: '98.60', payment: 'Card', status: 'Refunded', personalization: 'Text + Image', color: 'secondary' },
  { id: 'NW-10475', customer: 'Victor Lungu', email: 'victor.lungu@example.com', date: 'Nov 20, 2026', items: 1, total: '19.90', payment: 'PayPal', status: 'Shipped', personalization: 'Text', color: 'primary' }
];

const ORDER_STAT_CARDS = [
  { id: 'ordersPending', label: 'Pending', value: 12, display: '12', icon: 'clock', color: 'warning', trend: 'down', tone: 'success', change: '3', caption: 'fewer than yesterday', sparkline: [18, 16, 17, 15, 14, 15, 13, 12] },
  { id: 'ordersProduction', label: 'In production', value: 34, display: '34', icon: 'printer', color: 'primary', trend: 'up', change: '6', caption: 'since yesterday', sparkline: [22, 25, 24, 27, 29, 30, 31, 34] },
  { id: 'ordersShipped', label: 'Shipped', value: 58, display: '58', icon: 'truck', color: 'info', trend: 'up', change: '11%', caption: 'this week', sparkline: [40, 42, 45, 47, 50, 52, 55, 58] },
  { id: 'ordersDelivered', label: 'Delivered', value: 1742, display: '1,742', icon: 'check-circle', color: 'success', trend: 'up', change: '8.4%', sparkline: [1420, 1480, 1510, 1560, 1610, 1660, 1700, 1742] }
];

const ORDER_STATUS_TABS = [
  { label: 'All', count: 1846 },
  { label: 'Pending', count: 12 },
  { label: 'Processing', count: 34 },
  { label: 'Shipped', count: 58 },
  { label: 'Delivered', count: 1742 }
];

const ORDER_FILTERS = [
  { label: 'Payment', name: 'payment', options: ['Card', 'PayPal', 'Apple Pay', 'Cash on delivery'] },
  { label: 'Personalization', name: 'personalization', options: ['Text', 'Image', 'Text + Image'] }
];

const ICON_PATHS = {
  'activity': <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
  'alert-triangle': <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>,
  'archive': <><polyline points="21 8 21 21 3 21 3 8" /><rect x="1" y="3" width="22" height="5" /><line x1="10" y1="12" x2="14" y2="12" /></>,
  'arrow-down-right': <><line x1="7" y1="7" x2="17" y2="17" /><polyline points="17 7 17 17 7 17" /></>,
  'arrow-up-right': <><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></>,
  'bell': <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></>,
  'calendar': <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
  'cart': <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>,
  'check-circle': <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>,
  'chevron-down': <polyline points="6 9 12 15 18 9" />,
  'chevron-left': <polyline points="15 18 9 12 15 6" />,
  'chevron-right': <polyline points="9 18 15 12 9 6" />,
  'clock': <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
  'dashboard': <><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></>,
  'download': <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></>,
  'external-link': <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>,
  'eye': <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>,
  'file-text': <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></>,
  'layers': <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>,
  'logout': <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
  'megaphone': <><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></>,
  'menu': <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>,
  'message': <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  'more': <><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></>,
  'package': <><line x1="16.5" y1="9.4" x2="7.5" y2="4.21" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>,
  'palette': <><circle cx="13.5" cy="6.5" r="1.5" /><circle cx="17.5" cy="10.5" r="1.5" /><circle cx="8.5" cy="7.5" r="1.5" /><circle cx="6.5" cy="12.5" r="1.5" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.75 1.5-1.66 0-.43-.17-.83-.44-1.12-.28-.29-.44-.68-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z" /></>,
  'plus': <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>,
  'printer': <><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></>,
  'search': <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
  'settings': <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>,
  'shield': <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  'tag': <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>,
  'truck': <><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>,
  'user': <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
  'user-plus': <><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></>,
  'users': <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
  'x-circle': <><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></>
};

/* Chart helpers, same defaults as ChartHandler.buildOptions */

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function bodyFontFamily() {
  return typeof document !== 'undefined' ? getComputedStyle(document.body).fontFamily : undefined;
}

function formatNumber(value, compact) {
  const number = Number(value);

  if (value === null || value === undefined || Number.isNaN(number)) {
    return '';
  }

  const options = compact
    ? { notation: 'compact', maximumFractionDigits: 1 }
    : { maximumFractionDigits: 2 };

  return new Intl.NumberFormat('en-US', options).format(number);
}

function baseOptions(config) {
  return {
    chart: {
      type: config.type,
      height: config.height || 300,
      stacked: false,
      fontFamily: bodyFontFamily(),
      foreColor: PALETTE.secondary,
      parentHeightOffset: 0,
      toolbar: { show: false },
      zoom: { enabled: false },
      sparkline: { enabled: Boolean(config.sparkline) },
      animations: {
        enabled: !prefersReducedMotion(),
        speed: 900,
        animateGradually: { enabled: true, delay: 90 },
        dynamicAnimation: { enabled: true, speed: 450 }
      }
    },
    series: config.series,
    colors: (config.colors || ['primary']).map((name) => PALETTE[name] || PALETTE.primary),
    dataLabels: { enabled: false },
    legend: {
      show: !config.sparkline,
      position: 'top',
      horizontalAlign: 'left',
      fontWeight: 500,
      itemMargin: { horizontal: 10, vertical: 4 }
    },
    grid: {
      borderColor: PALETTE.border,
      strokeDashArray: 4,
      padding: { left: 8, right: 8 },
      xaxis: { lines: { show: false } }
    },
    tooltip: {
      theme: 'light',
      y: { formatter: (value) => formatNumber(value, false) }
    },
    xaxis: {
      categories: config.categories || [],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { fontSize: '12px' } }
    },
    yaxis: {
      labels: { formatter: (value) => formatNumber(value, true) }
    }
  };
}

function sparklineOptions(config) {
  const options = baseOptions({ ...config, type: 'area', sparkline: true });

  return {
    ...options,
    stroke: { curve: 'smooth', width: 2 },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.45, opacityTo: 0, stops: [0, 100] } },
    plotOptions: { bar: { columnWidth: '60%', borderRadius: 2 } },
    tooltip: {
      ...options.tooltip,
      fixed: { enabled: false },
      x: { show: false },
      marker: { show: false },
      y: { ...options.tooltip.y, title: { formatter: () => '' } }
    }
  };
}

function showChartError(element, id, message, error) {
  console.error('Chart #' + id + ': ' + message, error || '');
  element.classList.add('flex', 'items-center', 'justify-center', 'p-4', 'border', 'border-slate-200', 'rounded-lg', 'text-sm', 'text-slate-500');
  element.textContent = 'This chart could not be loaded.';
}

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

function Chart({ id, options, label, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return undefined;
    }

    if (typeof window === 'undefined' || !window.ApexCharts) {
      showChartError(element, id, 'ApexCharts is not loaded');
      return undefined;
    }

    // reserve the final height so the page does not jump when the chart is drawn
    element.style.minHeight = ((options.chart && options.chart.height) || 300) + 'px';

    let chart = null;

    try {
      chart = new window.ApexCharts(element, options);
      chart.render().catch((error) => showChartError(element, id, 'chart could not be rendered', error));
    } catch (error) {
      showChartError(element, id, 'chart could not be rendered', error);
    }

    return () => {
      if (chart) {
        chart.destroy();
      }
    };
  }, [id, options]);

  return <div id={id} className={'dash-chart ' + (className || '')} role="img" aria-label={label} ref={ref} />;
}

function StatCard({ card }) {
  const tone = card.tone || (card.trend === 'up' ? 'success' : 'danger');
  const sparkOptions = useMemo(() => (card.sparkline ? sparklineOptions({
    height: 44,
    colors: [card.color],
    series: [{ name: card.label, data: card.sparkline }]
  }) : null), [card]);

  return (
    <article className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card h-full rounded-xl shadow-sm border-0">
      <div className="p-4 flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="min-w-0">
            <h2 className="text-sm font-medium mb-1 text-slate-500">{card.label}</h2>
            <p className="text-xl font-semibold font-bold mb-0">{card.prefix}{card.display}{card.suffix}</p>
          </div>
          <span className={'inline-flex shrink-0 rounded-lg p-2 ' + adminColorClasses(card.color)}><Icon name={card.icon} size={22} /></span>
        </div>

        <div className="flex items-end justify-between gap-2 mt-auto">
          <p className="text-sm mb-0">
            <span className={'inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full inline-flex items-center gap-1 ' + adminColorClasses(tone)}><Icon name={card.trend === 'up' ? 'arrow-up-right' : 'arrow-down-right'} size={12} /> {card.change}</span>
            {' '}
            <span className="text-slate-500">{card.caption || 'vs last month'}</span>
          </p>
          {sparkOptions && (
            <div className="dash-sparkline shrink-0">
              <Chart id={card.id + 'Spark'} options={sparkOptions} label={card.label + ' trend'} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function TableToolbar({ id, placeholder = 'Search', filters = [], selectedCount }) {
  return (
    <div className="p-4 border-b border-slate-200 flex flex-wrap items-center gap-2">
      <form className="grow" role="search" action="#">
        <label htmlFor={id + 'Search'} className="sr-only">{placeholder}</label>
        <div className="flex text-sm">
          <span className="inline-flex items-center border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-500 bg-white text-slate-500"><Icon name="search" size={16} /></span>
          <input type="search" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 border-s-0" id={id + 'Search'} name="q" placeholder={placeholder} />
        </div>
      </form>
      {filters.map((filter, index) => (
        <React.Fragment key={filter.name}>
          <label htmlFor={id + 'Filter' + (index + 1)} className="sr-only">{filter.label}</label>
          <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 px-2.5 py-1.5 text-sm w-auto" id={id + 'Filter' + (index + 1)} name={filter.name}>
            <option value="">{filter.label}: All</option>
            {filter.options.map((option) => <option value={option.toLowerCase()} key={option}>{option}</option>)}
          </select>
        </React.Fragment>
      ))}
      <p className="text-sm text-slate-500 mb-0 min-[992px]:ms-auto" hidden={selectedCount === 0}><span>{selectedCount}</span> selected</p>
    </div>
  );
}

function TableFooter({ shown, total, pages, current = 1, label = 'Table pagination' }) {
  const pageNumbers = Array.from({ length: pages }, (item, index) => index + 1);

  return (
    <div className="border-t border-slate-200 px-4 py-3 bg-transparent py-4 flex flex-wrap items-center justify-between gap-2">
      <p className="text-sm text-slate-500 mb-0">Showing <span className="font-semibold text-slate-900">{shown}</span> of <span className="font-semibold text-slate-900">{total}</span> results</p>
      <nav aria-label={label}>
        <ul className="flex items-center gap-1 text-sm mb-0">
          <li className={'list-none' + (current === 1 ? ' pointer-events-none opacity-50' : '')}>
            <a className="flex items-center justify-center rounded-md px-3 py-1.5 text-sm text-slate-600 transition-colors hover:bg-slate-100" href="#" aria-label="Previous page"><Icon name="chevron-left" size={14} /></a>
          </li>
          {pageNumbers.map((page) => (
            <li className={'list-none' + (page === current ? ' bg-primary text-white' : '')} aria-current={page === current ? 'page' : undefined} key={page}>
              <a className="flex items-center justify-center rounded-md px-3 py-1.5 text-sm text-slate-600 transition-colors hover:bg-slate-100" href="#">{page}</a>
            </li>
          ))}
          <li className={'list-none' + (current === pages ? ' pointer-events-none opacity-50' : '')}>
            <a className="flex items-center justify-center rounded-md px-3 py-1.5 text-sm text-slate-600 transition-colors hover:bg-slate-100" href="#" aria-label="Next page"><Icon name="chevron-right" size={14} /></a>
          </li>
        </ul>
      </nav>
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

function OrdersHeader() {
  return (
    <PageHeading
      title="Orders"
      subtitle="Track, fulfil and manage every customer order"
      crumbs={[
        { label: 'Dashboard', url: '/admin/dashboard' },
        { label: 'Orders' }
      ]}
    >
      <a href="/admin/reports" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-300 text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-300 inline-flex items-center gap-2"><Icon name="download" size={16} /> Export CSV</a>
      <a href="/admin/order-detail" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/30 inline-flex items-center gap-2"><Icon name="plus" size={16} /> Create order</a>
    </PageHeading>
  );
}

function OrderStats() {
  return (
    <section className="mb-6" aria-label="Orders by status">
      <div className="grid grid-cols-12 gap-6">
        {ORDER_STAT_CARDS.map((card) => (
          <div className="col-span-12 min-[576px]:col-span-6 col-span-12 min-[1400px]:col-span-3" key={card.id}>
            <StatCard card={card} />
          </div>
        ))}
      </div>
    </section>
  );
}

function OrdersTable() {
  const [selectedIds, setSelectedIds] = useState([]);
  const selectAllRef = useRef(null);
  const total = ORDERS.length;
  const selectedCount = selectedIds.length;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = selectedCount > 0 && selectedCount < total;
    }
  }, [selectedCount, total]);

  function handleSelectAll(event) {
    setSelectedIds(event.target.checked ? ORDERS.map((order) => order.id) : []);
  }

  function handleSelectItem(id, checked) {
    setSelectedIds((current) => (checked ? current.concat(id) : current.filter((item) => item !== id)));
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm" aria-labelledby="ordersTableTitle">
      <div className="border-b border-slate-200 px-4 py-3 bg-transparent py-4">
        <h2 className="sr-only" id="ordersTableTitle">All orders</h2>
        <ul className="flex gap-4 border-b border-slate-200 flex-nowrap overflow-x-auto" aria-label="Filter orders by status">
          {ORDER_STATUS_TABS.map((tab, index) => (
            <li className="list-none" key={tab.label}>
              <a className={'flex items-center rounded-lg px-3 py-2 text-sm transition-colors whitespace-nowrap' + (index === 0 ? ' bg-primary text-white' : '')} href="#" aria-current={index === 0 ? 'page' : undefined}>{tab.label} <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full bg-secondary/10 text-secondary ms-1">{tab.count}</span></a>
            </li>
          ))}
        </ul>
      </div>

      <TableToolbar id="orders" placeholder="Search by order, customer or email" filters={ORDER_FILTERS} selectedCount={selectedCount} />

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm dash-table [&_tbody_tr:hover]:bg-slate-50 align-middle mb-0">
          <caption className="sr-only">Orders list</caption>
          <thead className="bg-slate-50 uppercase text-sm whitespace-nowrap">
            <tr>
              <th scope="col">
                <input className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary/30" type="checkbox" aria-label="Select all orders" ref={selectAllRef} checked={total > 0 && selectedCount === total} onChange={handleSelectAll} />
              </th>
              <th scope="col">Order</th>
              <th scope="col">Customer</th>
              <th scope="col" className="hidden min-[992px]:table-cell">Payment</th>
              <th scope="col" className="hidden min-[768px]:table-cell">Personalization</th>
              <th scope="col" className="text-right">Items</th>
              <th scope="col" className="text-right">Total</th>
              <th scope="col">Status</th>
              <th scope="col"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {ORDERS.map((order) => (
              <tr key={order.id}>
                <td>
                  <input className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary/30" type="checkbox" aria-label={'Select order ' + order.id} checked={selectedIds.includes(order.id)} onChange={(event) => handleSelectItem(order.id, event.target.checked)} />
                </td>
                <td>
                  <a href="/admin/order-detail" className="font-semibold no-underline">#{order.id}</a>
                  <span className="block text-sm text-slate-500">{order.date}</span>
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    <Avatar name={order.customer} color={order.color} size="sm" />
                    <div className="min-w-0">
                      <span className="block whitespace-nowrap">{order.customer}</span>
                      <span className="block text-sm text-slate-500 truncate">{order.email}</span>
                    </div>
                  </div>
                </td>
                <td className="hidden min-[992px]:table-cell text-sm">{order.payment}</td>
                <td className="hidden min-[768px]:table-cell text-sm text-slate-500">{order.personalization}</td>
                <td className="text-right">{order.items}</td>
                <td className="text-right font-semibold">${order.total}</td>
                <td><StatusBadge status={order.status} /></td>
                <td className="text-right">
                  <div className="group relative">
                    <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 border-0 rounded-full inline-flex items-center justify-center p-2 px-3 py-1.5 text-xs" data-bs-toggle="dropdown" aria-expanded="false" aria-label={'Actions for order ' + order.id}><Icon name="more" size={18} /></button>
                    <ul className="absolute right-0 top-full z-50 hidden min-w-48 rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-lg group-hover:block focus-within:block right-0 shadow-md border-0">
                      <li><a className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2" href="/admin/order-detail"><Icon name="eye" size={16} /> View details</a></li>
                      <li><a className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2" href="#"><Icon name="printer" size={16} /> Print invoice</a></li>
                      <li><a className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2" href="#"><Icon name="truck" size={16} /> Mark as shipped</a></li>
                      <li><hr className="my-1 border-t border-slate-200" /></li>
                      <li><a className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2 text-danger" href="#"><Icon name="x-circle" size={16} /> Cancel order</a></li>
                    </ul>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <TableFooter shown={8} total={1846} pages={5} current={1} label="Orders pagination" />
    </section>
  );
}

export default function AdminOrders() {
  useEffect(() => {
    document.title = 'Orders | Northwind Admin';
  }, []);

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 absolute top-0 left-0 m-2 inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/30 px-3 py-1.5 text-xs z-30" href="#dashboard-content">Skip to content</a>

      <div className="flex min-h-screen overflow-x-clip" data-dashboard="">
        <Sidebar activeNav="orders" />

        <div className="flex flex-col grow min-w-0">
          <Topbar />

          <main id="dashboard-content" className="grow px-4 py-6 min-[768px]:px-6 min-[1200px]:px-12">
            <OrdersHeader />
            <OrderStats />
            <OrdersTable />
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}
