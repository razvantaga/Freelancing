import { setAdminSidebarOpen, adminColorClasses } from '../../lib/adminStyles';
import React, { useEffect, useRef, useState } from 'react';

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

const DISTRIBUTION = [
  { stars: 5, count: 1248, share: 72 },
  { stars: 4, count: 312, share: 18 },
  { stars: 3, count: 104, share: 6 },
  { stars: 2, count: 41, share: 2 },
  { stars: 1, count: 29, share: 2 }
];

const REVIEWS = [
  { name: 'Maria Ionescu', color: 'primary', product: 'Custom Name T-Shirt', stars: 5, date: 'Nov 22, 2026', status: 'Published', text: 'The print is sharp and the colors match the preview exactly. My team loved the shirts!', reply: 'Thank you, Maria! Good luck to the team this season.' },
  { name: 'Radu Stan', color: 'success', product: 'Photo Mug 330ml', stars: 4, date: 'Nov 21, 2026', status: 'Published', text: 'Great gift, the photo looks lovely. Delivery took one day longer than expected.', reply: '' },
  { name: 'Ioana Marin', color: 'warning', product: 'Embroidered Cap', stars: 2, date: 'Nov 20, 2026', status: 'In review', text: 'The embroidery is nice, but my text was shortened without asking me first.', reply: '' },
  { name: 'Elena Dumitru', color: 'info', product: 'Photo Poster A3', stars: 5, date: 'Nov 19, 2026', status: 'Published', text: 'Beautiful paper quality, arrived well protected. Will order again for Christmas.', reply: '' }
];

const SENTIMENT_CHART = {
  type: 'line',
  height: 200,
  colors: ['warning'],
  format: 'number',
  decimals: 1,
  series: [{ name: 'Average rating', data: [4.4, 4.5, 4.5, 4.6, 4.6, 4.7] }],
  categories: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
  options: { yaxis: { min: 4, max: 5, tickAmount: 2 }, markers: { size: 4 } }
};

const ICON_PATHS = {
  'search': <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
  'user': <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
  'menu': <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>,
  'chevron-right': <polyline points="9 18 15 12 9 6" />,
  'chevron-left': <polyline points="15 18 9 12 15 6" />,
  'star': <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
  'star-fill': <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
  'shield': <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  'trash': <><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>,
  'check': <polyline points="20 6 9 17 4 12" />,
  'package': <><line x1="16.5" y1="9.4" x2="7.5" y2="4.21" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>,
  'logout': <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
  'tag': <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>,
  'plus': <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>,
  'dashboard': <><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></>,
  'activity': <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
  'users': <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
  'user-plus': <><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></>,
  'cart': <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>,
  'layers': <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>,
  'archive': <><polyline points="21 8 21 21 3 21 3 8" /><rect x="1" y="3" width="22" height="5" /><line x1="10" y1="12" x2="14" y2="12" /></>,
  'megaphone': <><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></>,
  'message': <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  'file-text': <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></>,
  'settings': <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>,
  'bell': <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></>,
  'calendar': <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
  'palette': <><circle cx="13.5" cy="6.5" r="1.5" /><circle cx="17.5" cy="10.5" r="1.5" /><circle cx="8.5" cy="7.5" r="1.5" /><circle cx="6.5" cy="12.5" r="1.5" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.75 1.5-1.66 0-.43-.17-.83-.44-1.12-.28-.29-.44-.68-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z" /></>,
  'alert-triangle': <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>,
  'chevron-down': <polyline points="6 9 12 15 18 9" />,
  'external-link': <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>
};

function Icon({ name, size = 20, className = '' }) {
  const isFilled = name === 'star-fill';

  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill={isFilled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={isFilled ? '1' : '1.75'} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICON_PATHS[name] || null}
    </svg>
  );
}

function StatusBadge({ status }) {
  const color = STATUS_COLORS[status] || 'secondary';

  return <span className={`inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full ${adminColorClasses(color)}`}>{status}</span>;
}

function Avatar({ name, color = 'primary', size = '' }) {
  const initials = (name || '').split(' ').slice(0, 2).map((part) => part.charAt(0)).join('');
  const sizeClass = size ? ` dash-avatar-${size}` : '';

  return (
    <span className={`dash-avatar${sizeClass} inline-flex items-center justify-center shrink-0 rounded-full font-bold uppercase ${adminColorClasses(color)}`} aria-hidden="true">{initials}</span>
  );
}

function Rating({ value, reviews = 0, size = 14 }) {
  const filled = Math.floor(value);

  return (
    <div className="flex items-center gap-1 text-sm">
      <span className="inline-flex text-warning">
        {[1, 2, 3, 4, 5].map((index) => (
          <Icon name={index <= filled ? 'star-fill' : 'star'} size={size} key={index} />
        ))}
      </span>
      <span className="sr-only">Rated {value} out of 5</span>
      {reviews > 0 && <span className="text-slate-500">({reviews})</span>}
    </div>
  );
}

function PageHeading({ title, subtitle = '', crumbs = [], children }) {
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
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

function PanelHeader({ title, subtitle = '', id = '', children }) {
  return (
    <div className="border-b border-slate-200 px-4 py-3 bg-transparent py-4 flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 className="text-sm font-semibold mb-0" id={id || undefined}>{title}</h2>
        {subtitle && <p className="text-sm text-slate-500 mb-0">{subtitle}</p>}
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
    <div className={`h-2 w-full overflow-hidden rounded-full bg-slate-200${className ? ` ${className}` : ''}`} role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin="0" aria-valuemax="100">
      <div className={`h-full rounded-full transition-all rounded-full ${adminColorClasses(color, 'solid')}`} ref={barRef} />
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
          <li className={`page-item${current === 1 ? ' pointer-events-none opacity-50' : ''}`}>
            <a className="flex items-center justify-center rounded-md px-3 py-1.5 text-sm text-slate-600 transition-colors hover:bg-slate-100" href="#" aria-label="Previous page"><Icon name="chevron-left" size={14} /></a>
          </li>
          {pageNumbers.map((page) => (
            <li className={`page-item${page === current ? ' bg-primary text-white' : ''}`} aria-current={page === current ? 'page' : undefined} key={page}>
              <a className="flex items-center justify-center rounded-md px-3 py-1.5 text-sm text-slate-600 transition-colors hover:bg-slate-100" href="#">{page}</a>
            </li>
          ))}
          <li className={`page-item${current === pages ? ' pointer-events-none opacity-50' : ''}`}>
            <a className="flex items-center justify-center rounded-md px-3 py-1.5 text-sm text-slate-600 transition-colors hover:bg-slate-100" href="#" aria-label="Next page"><Icon name="chevron-right" size={14} /></a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

function getColor(name) {
  if (name.charAt(0) === '#') {
    return name;
  }

  return PALETTE[name] || PALETTE.primary;
}

function formatValue(value, config, compact = false) {
  const number = Number(value);

  if (value === null || value === undefined || Number.isNaN(number)) {
    return '';
  }

  const format = config.format || 'number';
  const decimals = config.decimals;
  const options = compact
    ? { notation: 'compact', maximumFractionDigits: 1 }
    : { maximumFractionDigits: decimals !== undefined ? decimals : 2 };

  if (!compact && decimals !== undefined) {
    options.minimumFractionDigits = decimals;
  }

  if (format === 'currency') {
    return new Intl.NumberFormat('en-US', { ...options, style: 'currency', currency: 'USD' }).format(number);
  }

  const formatted = new Intl.NumberFormat('en-US', options).format(number);

  return format === 'percent' ? `${formatted}%` : formatted;
}

// Deep merge of plain objects; arrays and other values from source replace the target value
function mergeOptions(target, source) {
  const result = { ...target };

  Object.keys(source).forEach((key) => {
    const value = source[key];
    const isObject = value !== null && typeof value === 'object' && !Array.isArray(value);
    const targetIsObject = result[key] !== null && typeof result[key] === 'object' && !Array.isArray(result[key]);

    result[key] = isObject && targetIsObject ? mergeOptions(result[key], value) : value;
  });

  return result;
}

function baseOptions(config) {
  return {
    chart: {
      type: config.type,
      height: config.height || 300,
      stacked: Boolean(config.stacked),
      foreColor: PALETTE.secondary,
      parentHeightOffset: 0,
      toolbar: { show: false },
      zoom: { enabled: false },
      sparkline: { enabled: Boolean(config.sparkline) },
      animations: {
        enabled: true,
        speed: 900,
        animateGradually: { enabled: true, delay: 90 },
        dynamicAnimation: { enabled: true, speed: 450 }
      }
    },
    series: config.series,
    colors: (config.colors || ['primary']).map((color) => getColor(color)),
    dataLabels: { enabled: false },
    legend: {
      show: config.legend !== false && !config.sparkline,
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
      y: { formatter: (value) => formatValue(value, config) }
    },
    xaxis: {
      categories: config.categories || [],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { fontSize: '12px' } }
    },
    yaxis: {
      labels: { formatter: (value) => formatValue(value, config, true) }
    }
  };
}

// Defaults for the chart types used on this page (same values as ChartHandler)
function typeOptions(config) {
  const series = config.series || [];

  switch (config.type) {
    case 'line':
      return {
        stroke: {
          curve: 'smooth',
          width: series.map((item) => (item.type === 'column' ? 0 : 3))
        },
        fill: {
          type: series.map((item) => (item.type === 'area' ? 'gradient' : 'solid')),
          opacity: series.map((item) => (item.type === 'area' ? 0.3 : 1)),
          gradient: { opacityFrom: 0.35, opacityTo: 0, stops: [0, 100] }
        },
        plotOptions: { bar: { columnWidth: '50%', borderRadius: 5, borderRadiusApplication: 'end' } },
        markers: { size: 0, hover: { size: 5 } }
      };

    default:
      return {};
  }
}

function buildOptions(config) {
  return mergeOptions(mergeOptions(baseOptions(config), typeOptions(config)), config.options || {});
}

function showChartError(element, id, message, error) {
  console.error(`Chart #${id}: ${message}`, error || '');
  element.classList.add('flex', 'items-center', 'justify-center', 'p-4', 'border', 'border-slate-200', 'rounded-lg', 'text-sm', 'text-slate-500');
  element.textContent = 'This chart could not be loaded.';
}

function Chart({ id, options, label, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    // reserve the final height so the page does not jump when the chart is drawn
    element.style.minHeight = `${options.chart.height}px`;

    if (typeof window === 'undefined' || !window.ApexCharts) {
      showChartError(element, id, 'ApexCharts is not loaded');
      return undefined;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let chart;

    try {
      chart = new window.ApexCharts(element, mergeOptions(options, {
        chart: {
          fontFamily: window.getComputedStyle(document.body).fontFamily,
          animations: { enabled: !reducedMotion }
        }
      }));
      chart.render().catch((error) => showChartError(element, id, 'chart could not be rendered', error));
    } catch (error) {
      showChartError(element, id, 'chart could not be rendered', error);
      return undefined;
    }

    return () => chart.destroy();
  }, [id, options]);

  return <div id={id} className={'dash-chart ' + (className || '')} role="img" aria-label={label} ref={ref} />;
}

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
              <p className="text-sm font-semibold uppercase text-white/50 mx-4 mt-4 mb-2" id={`navGroup${groupIndex + 1}`}>{group.title}</p>
              <ul className="flex gap-1 flex-col mb-4" aria-labelledby={`navGroup${groupIndex + 1}`}>
                {group.items.map((item) => {
                  const isActive = item.key === activeNav;

                  return (
                    <li className="list-none" key={item.key}>
                      <a href={item.url} className={`flex items-center rounded-lg px-3 py-2 text-sm transition-colors flex items-center gap-4 rounded-lg py-2 px-4 mb-1 ${isActive ? 'bg-white/10 text-white' : 'text-white/75 hover:text-white'}`} aria-current={isActive ? 'page' : undefined}>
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
                      <span className={`inline-flex shrink-0 rounded-lg p-2 ${adminColorClasses(item.color)}`}><Icon name={item.icon} size={16} /></span>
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

function ReviewsHeader() {
  return (
    <PageHeading
      title="Reviews"
      subtitle="Moderate and reply to customer feedback"
      crumbs={[
        { label: 'Dashboard', url: '/admin/dashboard' },
        { label: 'Reviews' }
      ]}
    >
      <label htmlFor="reviewsSort" className="sr-only">Sort reviews</label>
      <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 w-auto" id="reviewsSort" name="sort">
        <option value="newest">Newest first</option>
        <option value="lowest">Lowest rating</option>
        <option value="unanswered">Unanswered</option>
      </select>
    </PageHeading>
  );
}

function RatingOverview() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm" aria-labelledby="ratingOverviewTitle">
      <PanelHeader title="Rating overview" subtitle="1,734 reviews" id="ratingOverviewTitle" />

      <div className="p-4">
        <div className="flex items-center gap-4 mb-6">
          <p className="text-[2.5rem] leading-tight mb-0">4.7</p>
          <div>
            <Rating value={4.7} reviews={0} size={18} />
            <p className="text-sm text-slate-500 mb-0">94% would recommend</p>
          </div>
        </div>

        <ul className="list-none p-0 grid gap-2 mb-0">
          {DISTRIBUTION.map((row) => {
            let color = 'danger';

            if (row.stars >= 4) {
              color = 'warning';
            } else if (row.stars === 3) {
              color = 'secondary';
            }

            return (
              <li className="flex items-center gap-2 text-sm" key={row.stars}>
                <span>{row.stars}★</span>
                <ProgressBar value={row.share} color={color} label={`${row.stars} star reviews`} className="grow" />
                <span className="text-slate-500 text-right">{row.count}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const SENTIMENT_OPTIONS = buildOptions(SENTIMENT_CHART);

function SentimentChart() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm" aria-labelledby="sentimentChartTitle">
      <PanelHeader title="Average rating trend" subtitle="Last 6 months" id="sentimentChartTitle" />

      <div className="p-4">
        <Chart id="sentimentChart" options={SENTIMENT_OPTIONS} label="Line chart of the average review rating per month" />
      </div>
    </section>
  );
}

function ReviewsList() {
  const [openReplies, setOpenReplies] = useState({});

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm" aria-labelledby="reviewsListTitle">
      <div className="border-b border-slate-200 px-4 py-3 bg-transparent py-4">
        <h2 className="text-sm font-semibold mb-0" id="reviewsListTitle">Latest reviews</h2>
      </div>

      <ul className="list-none p-0 mb-0">
        {REVIEWS.map((review, index) => {
          const number = index + 1;

          return (
            <li className={`p-4${index > 0 ? ' border-t border-slate-200' : ''}`} key={review.name}>
              <div className="flex flex-wrap items-start gap-4">
                <Avatar name={review.name} color={review.color} />
                <div className="grow min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <p className="font-semibold mb-0">{review.name} <span className="text-sm font-normal text-slate-500">on {review.product}</span></p>
                    <StatusBadge status={review.status} />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Rating value={review.stars} reviews={0} size={14} />
                    <span className="text-sm text-slate-400">{review.date}</span>
                  </div>
                  <p className="mb-4">{review.text}</p>

                  {review.reply && (
                    <div className="bg-slate-50 border-s border-slate-200 border-4 border-primary rounded-lg p-4 text-sm mb-4">
                      <p className="font-semibold mb-1">Reply from Northwind</p>
                      <p className="mb-0">{review.reply}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {!review.reply && (
                      <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5 text-xs border border-slate-300 text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-300 inline-flex items-center gap-1" aria-expanded={Boolean(openReplies[number])} aria-controls={`reviewReply${number}`} onClick={() => setOpenReplies((current) => ({ ...current, [number]: !current[number] }))}><Icon name="message" size={14} /> Reply</button>
                    )}
                    {review.status !== 'Published' && (
                      <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5 text-xs bg-success text-white hover:bg-success/90 inline-flex items-center gap-1"><Icon name="check" size={14} /> Publish</button>
                    )}
                    <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5 text-xs border border-danger text-danger hover:bg-danger/10 focus-visible:ring-danger/30 inline-flex items-center gap-1"><Icon name="trash" size={14} /> Hide</button>
                  </div>

                  {!review.reply && (
                    <form className={`${openReplies[number] ? 'block' : 'hidden'} mt-4`} id={`reviewReply${number}`} action="#">
                      <label htmlFor={`reviewReplyText${number}`} className="sr-only">Reply to {review.name}</label>
                      <textarea className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 mb-2" id={`reviewReplyText${number}`} name="reply" rows="2" placeholder="Write a public reply..." />
                      <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5 text-xs bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/30">Send reply</button>
                    </form>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <TableFooter shown={4} total={1734} pages={5} current={1} label="Reviews pagination" />
    </section>
  );
}

export default function AdminReviews() {
  useEffect(() => {
    document.title = 'Reviews | Northwind Admin';
  }, []);

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 absolute top-0 left-0 m-2 inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/30 px-3 py-1.5 text-xs z-30" href="#dashboard-content">Skip to content</a>

      <div className="flex min-h-screen overflow-x-clip" data-dashboard="">
        <Sidebar activeNav="reviews" />

        <div className="flex flex-col grow min-w-0">
          <Topbar />

          <main id="dashboard-content" className="grow px-4 py-6 min-[768px]:px-6 min-[1200px]:px-12">
            <ReviewsHeader />

            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 min-[1200px]:col-span-4 grid gap-6 content-start">
                <RatingOverview />
                <SentimentChart />
              </div>
              <div className="col-span-12 min-[1200px]:col-span-8">
                <ReviewsList />
              </div>
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}
