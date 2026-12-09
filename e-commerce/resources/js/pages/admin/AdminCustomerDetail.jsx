import { setAdminSidebarOpen, adminColorClasses } from '../../lib/adminStyles';
import React, { useEffect, useMemo, useRef } from 'react';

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

const STATUS_COLORS = {
  'Active': 'success', 'Delivered': 'success', 'Paid': 'success', 'Approved': 'success', 'Published': 'success', 'In stock': 'success', 'Completed': 'success', 'Running': 'success',
  'Shipped': 'info', 'Scheduled': 'info', 'In production': 'info',
  'Processing': 'warning', 'Low stock': 'warning', 'In review': 'warning', 'Pending': 'warning', 'Paused': 'warning',
  'Cancelled': 'danger', 'Out of stock': 'danger', 'Needs changes': 'danger', 'Failed': 'danger', 'Expired': 'danger',
  'Refunded': 'accent', 'VIP': 'primary', 'Returning': 'info', 'New': 'accent',
  'Draft': 'secondary', 'Invited': 'secondary'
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

const MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];

const KPIS = [
  { label: 'Total spent', value: 1284.5, display: '1,284.50', prefix: '$', decimals: 2, icon: 'dollar', color: 'primary' },
  { label: 'Orders', value: 18, display: '18', icon: 'cart', color: 'accent' },
  { label: 'Avg. order value', value: 71.36, display: '71.36', prefix: '$', decimals: 2, icon: 'bar-chart', color: 'success' },
  { label: 'Designs created', value: 24, display: '24', icon: 'palette', color: 'warning' }
];

const CUSTOMER_ORDERS = [
  { id: 'NW-10482', date: 'Nov 23, 2026', items: 3, total: '86.70', status: 'Processing' },
  { id: 'NW-10311', date: 'Oct 30, 2026', items: 2, total: '156.00', status: 'Delivered' },
  { id: 'NW-10194', date: 'Sep 14, 2026', items: 1, total: '88.00', status: 'Delivered' },
  { id: 'NW-10022', date: 'Aug 02, 2026', items: 1, total: '39.00', status: 'Delivered' },
  { id: 'NW-09871', date: 'Jul 11, 2026', items: 4, total: '124.00', status: 'Refunded' }
];

const FAVOURITES = [
  { name: 'Custom Name T-Shirt', orders: 7, share: 100, color: 'primary' },
  { name: 'Photo Mug 330ml', orders: 5, share: 71, color: 'accent' },
  { name: 'Photo Poster A3', orders: 3, share: 43, color: 'warning' },
  { name: 'Embroidered Cap', orders: 2, share: 29, color: 'success' }
];

function iconPaths(name) {
  switch (name) {
    case 'search':
      return <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>;
    case 'user':
      return <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>;
    case 'menu':
      return <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>;
    case 'shield':
      return <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
    case 'mail':
      return <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>;
    case 'phone':
      return <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />;
    case 'map-pin':
      return <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>;
    case 'check-circle':
      return <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>;
    case 'package':
      return <><line x1="16.5" y1="9.4" x2="7.5" y2="4.21" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>;
    case 'logout':
      return <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>;
    case 'tag':
      return <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>;
    case 'plus':
      return <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>;
    case 'dashboard':
      return <><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></>;
    case 'bar-chart':
      return <><line x1="12" y1="20" x2="12" y2="10" /><line x1="18" y1="20" x2="18" y2="4" /><line x1="6" y1="20" x2="6" y2="16" /></>;
    case 'activity':
      return <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />;
    case 'users':
      return <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>;
    case 'user-plus':
      return <><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></>;
    case 'cart':
      return <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>;
    case 'dollar':
      return <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>;
    case 'layers':
      return <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>;
    case 'archive':
      return <><polyline points="21 8 21 21 3 21 3 8" /><rect x="1" y="3" width="22" height="5" /><line x1="10" y1="12" x2="14" y2="12" /></>;
    case 'megaphone':
      return <><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></>;
    case 'message':
      return <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />;
    case 'file-text':
      return <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></>;
    case 'settings':
      return <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>;
    case 'bell':
      return <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></>;
    case 'calendar':
      return <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>;
    case 'palette':
      return <><circle cx="13.5" cy="6.5" r="1.5" /><circle cx="17.5" cy="10.5" r="1.5" /><circle cx="8.5" cy="7.5" r="1.5" /><circle cx="6.5" cy="12.5" r="1.5" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.75 1.5-1.66 0-.43-.17-.83-.44-1.12-.28-.29-.44-.68-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z" /></>;
    case 'alert-triangle':
      return <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>;
    case 'chevron-down':
      return <polyline points="6 9 12 15 18 9" />;
    case 'external-link':
      return <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>;
    default:
      return null;
  }
}

function Icon({ name, size = 20, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {iconPaths(name)}
    </svg>
  );
}

function StatusBadge({ status }) {
  const color = STATUS_COLORS[status] || 'secondary';

  return (
    <span className={'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium whitespace-nowrap ' + adminColorClasses(color)}>
      <span className={'h-1.5 w-1.5 shrink-0 rounded-full ' + adminColorClasses(color, 'solid')} aria-hidden="true" />
      {status}
    </span>
  );
}

function Avatar({ name, color = 'primary', size = '' }) {
  const initials = (name || '').split(' ').slice(0, 2).map((part) => part.charAt(0)).join('');

  return (
    <span className={'dash-avatar ' + (size ? 'dash-avatar-' + size + ' ' : '') + 'inline-flex items-center justify-center shrink-0 rounded-full font-bold uppercase ' + adminColorClasses(color)} aria-hidden="true">{initials}</span>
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

    barRef.current.style.width = Math.min(Math.max(number, 0), 100) + '%';
  }, [value]);

  return (
    <div className={className ? 'h-2 w-full overflow-hidden bg-brand-light ' + className : 'h-2 w-full overflow-hidden bg-brand-light'} role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin="0" aria-valuemax="100">
      <div className={'h-full transition-all ' + adminColorClasses(color, 'solid')} ref={barRef} />
    </div>
  );
}

// Deep merge of plain objects; arrays and other values from source replace the target value
function merge(target, source) {
  const result = { ...target };

  Object.keys(source).forEach((key) => {
    const value = source[key];
    const isObject = value !== null && typeof value === 'object' && !Array.isArray(value);
    const targetIsObject = result[key] !== null && typeof result[key] === 'object' && !Array.isArray(result[key]);

    result[key] = isObject && targetIsObject ? merge(result[key], value) : value;
  });

  return result;
}

function formatValue(value, config, compact = false) {
  const number = Number(value);

  if (value === null || value === undefined || Number.isNaN(number)) {
    return '';
  }

  const amount = config.absolute ? Math.abs(number) : number;
  const decimals = config.decimals;
  const format = config.format || 'number';
  const options = compact
    ? { notation: 'compact', maximumFractionDigits: 1 }
    : { maximumFractionDigits: decimals !== undefined ? decimals : 2 };

  if (!compact && decimals !== undefined) {
    options.minimumFractionDigits = decimals;
  }

  if (format === 'currency') {
    return new Intl.NumberFormat('en-US', { ...options, style: 'currency', currency: 'USD' }).format(amount);
  }

  const formatted = new Intl.NumberFormat('en-US', options).format(amount);

  return format === 'percent' ? formatted + '%' : formatted;
}

// Same defaults as ChartHandler.buildOptions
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
    colors: (config.colors || ['primary']).map((name) => PALETTE[name] || PALETTE.primary),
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

// Only the area variant of ChartHandler.getTypeOptions is used on this page
function chartOptions(config) {
  return merge(baseOptions(config), {
    stroke: { curve: 'smooth', width: 3, dashArray: config.dashed || 0 },
    fill: {
      type: 'gradient',
      gradient: { shadeIntensity: 1, opacityFrom: .35, opacityTo: 0, stops: [0, 95, 100] }
    },
    markers: { size: 0, hover: { size: 5 } }
  });
}

function showChartError(element, id, message, error) {
  console.error('Chart #' + id + ': ' + message, error || '');

  element.classList.add('flex', 'items-center', 'justify-center', 'p-4', 'border', 'border-brand/10', 'text-sm', 'text-brand-muted');
  element.textContent = 'This chart could not be loaded.';
}

function Chart({ id, options, label, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    let chart = null;
    let isCancelled = false;

    // load ApexCharts only in the browser, when a chart is mounted
    import('apexcharts')
      .then(({ default: ApexCharts }) => {
        if (isCancelled) {
          return;
        }

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const runtimeOptions = merge(options, {
          chart: {
            fontFamily: getComputedStyle(document.body).fontFamily,
            animations: { enabled: !reducedMotion }
          }
        });

        try {
          chart = new ApexCharts(element, runtimeOptions);
          chart.render().catch((error) => showChartError(element, id, 'chart could not be rendered', error));
        } catch (error) {
          showChartError(element, id, 'chart could not be rendered', error);
        }
      })
      .catch((error) => showChartError(element, id, 'ApexCharts could not be loaded', error));

    return () => {
      isCancelled = true;

      if (chart) {
        chart.destroy();
      }
    };
  }, [id, options]);

  return <div id={id} className={'dash-chart ' + (className || '')} role="img" aria-label={label} ref={ref} />;
}

function Sidebar({ activeNav }) {
  return (
    <aside className="dashboard-sidebar border-e border-brand/10 bg-white text-brand fixed inset-y-0 left-0 z-40 h-screen min-[992px]:sticky min-[992px]:top-0 self-start shrink-0" tabIndex={-1} id="dashboardSidebar" aria-labelledby="dashboardSidebarLabel" data-bs-theme="dark">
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
              <p className="text-xs font-medium text-brand-muted mx-3 mt-4 mb-2" id={'navGroup' + (groupIndex + 1)}>{group.title}</p>
              <ul className="flex gap-1 flex-col mb-4" aria-labelledby={'navGroup' + (groupIndex + 1)}>
                {group.items.map((item) => (
                  <li className="list-none" key={item.key}>
                    <a href={item.url} className={'flex items-center gap-3 px-3 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand ' + (item.key === activeNav ? 'bg-brand-light/70 font-medium text-brand shadow-[inset_2px_0_0_var(--color-brand)]' : 'text-brand-muted hover:bg-brand-background hover:text-brand')} aria-current={item.key === activeNav ? 'page' : undefined}>
                      <Icon name={item.icon} size={18} />
                      <span className="grow">{item.label}</span>
                      {item.badge && <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium tabular-nums bg-brand text-white">{item.badge}</span>}
                    </a>
                  </li>
                ))}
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
                      <span className={'inline-flex shrink-0 p-2 ' + adminColorClasses(item.color)}><Icon name={item.icon} size={16} /></span>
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

function CustomerDetailHeader() {
  return (
    <PageHeading
      title="Maria Ionescu"
      subtitle="Customer since March 2024"
      crumbs={[
        { label: 'Dashboard', url: '/admin/dashboard' },
        { label: 'Customers', url: '/admin/customers' },
        { label: 'Maria Ionescu' }
      ]}
    >
      <a href="mailto:maria.ionescu@example.com" className="tracking-[0.12em] uppercase text-xs inline-flex items-center justify-center gap-2 border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-brand/15 bg-white px-4 py-2.5 text-brand hover:bg-brand-light/60 inline-flex items-center gap-2"><Icon name="mail" size={16} /> Send email</a>
      <a href="/admin/marketing" className="tracking-[0.12em] uppercase text-xs inline-flex items-center justify-center gap-2 border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border-brand bg-brand px-4 py-2.5 text-white hover:bg-brand/90 inline-flex items-center gap-2"><Icon name="tag" size={16} /> Send coupon</a>
    </PageHeading>
  );
}

function ProfileCard() {
  return (
    <section className="min-w-0 border border-brand/10 bg-white text-brand overflow-hidden" aria-labelledby="profileCardTitle">
      <div className="h-24 border-b border-brand/10 bg-brand-light/70" aria-hidden="true" />
      <div className="p-4 text-center pt-0">
        <div className="dash-profile-avatar relative mb-4 inline-flex rounded-full border-4 border-white bg-white"><Avatar name="Maria Ionescu" color="primary" size="xl" /></div>
        <h2 className="font-display text-2xl mb-1" id="profileCardTitle">Maria Ionescu</h2>
        <p className="text-sm text-brand-muted mb-2">Bucharest, Romania</p>
        <StatusBadge status="VIP" />

        <ul className="list-none p-0 grid gap-2 text-sm text-left border-t border-brand/10 pt-4 mt-4 mb-0">
          <li className="flex items-center gap-2"><Icon name="mail" size={16} className="text-brand-muted" /> <a href="mailto:maria.ionescu@example.com" className="break-all">maria.ionescu@example.com</a></li>
          <li className="flex items-center gap-2"><Icon name="phone" size={16} className="text-brand-muted" /> +40 721 000 111</li>
          <li className="flex items-center gap-2"><Icon name="map-pin" size={16} className="text-brand-muted" /> Str. Exemplu 12, Bucharest</li>
          <li className="flex items-center gap-2"><Icon name="check-circle" size={16} className="text-success" /> Subscribed to newsletter</li>
        </ul>
      </div>
    </section>
  );
}

function FavouriteProducts() {
  return (
    <section className="min-w-0 border border-brand/10 bg-white text-brand" aria-labelledby="favouriteProductsTitle">
      <PanelHeader title="Favourite products" subtitle="Most ordered by this customer" id="favouriteProductsTitle" />

      <div className="p-6">
        <ul className="list-none p-0 grid gap-4 mb-0">
          {FAVOURITES.map((product) => (
            <li key={product.name}>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-semibold">{product.name}</span>
                <span className="text-brand-muted">{product.orders} orders</span>
              </div>
              <ProgressBar value={product.share} color={product.color} label={product.name + ' order share'} className="h-1.5! [&>div]:opacity-70" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CustomerKpis() {
  return (
    <section aria-label="Customer indicators">
      <div className="grid grid-cols-12 gap-4">
        {KPIS.map((kpi) => (
          <div className="col-span-6 col-span-12 min-[992px]:col-span-3" key={kpi.label}>
            <div className="min-w-0 border border-brand/10 bg-white text-brand h-full">
              <div className="p-6">
                <span className={'inline-flex shrink-0 p-2 mb-4 ' + adminColorClasses(kpi.color)}><Icon name={kpi.icon} size={18} /></span>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-brand-muted mb-2">{kpi.label}</p>
                <p className="font-display text-2xl mb-0">{kpi.prefix}{kpi.display}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SpendingChart() {
  const options = useMemo(() => chartOptions({
    type: 'area',
    height: 260,
    colors: ['accent'],
    format: 'currency',
    series: [{ name: 'Spent', data: [62, 0, 48, 95, 0, 71, 124, 39, 88, 0, 156, 87] }],
    categories: MONTHS
  }), []);

  return (
    <section className="min-w-0 border border-brand/10 bg-white text-brand" aria-labelledby="spendingChartTitle">
      <PanelHeader title="Spending history" subtitle="Amount spent per month, last 12 months" id="spendingChartTitle" />

      <div className="p-6">
        <Chart id="spendingChart" options={options} label="Area chart of monthly spending for this customer" />
      </div>
    </section>
  );
}

function CustomerOrders() {
  return (
    <section className="min-w-0 border border-brand/10 bg-white text-brand" aria-labelledby="customerOrdersTitle">
      <PanelHeader title="Order history" subtitle="18 orders in total" id="customerOrdersTitle">
        <a href="/admin/orders" className="inline-flex items-center border-b border-brand pb-1 text-xs font-medium text-brand no-underline transition-colors hover:text-brand-muted">View all</a>
      </PanelHeader>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm dash-table align-middle mb-0 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium [&_td]:px-5 [&_td]:py-4 [&_td]:whitespace-nowrap [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0">
          <caption className="sr-only">Orders placed by this customer</caption>
          <thead className="border-b border-brand/10 text-xs text-brand-muted whitespace-nowrap">
            <tr>
              <th scope="col">Order</th>
              <th scope="col">Date</th>
              <th scope="col" className="text-right">Items</th>
              <th scope="col" className="text-right">Total</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {CUSTOMER_ORDERS.map((order) => (
              <tr className="transition-colors hover:bg-brand-background/70" key={order.id}>
                <td><a href="/admin/order-detail" className="font-semibold no-underline">#{order.id}</a></td>
                <td className="text-sm text-brand-muted">{order.date}</td>
                <td className="text-right">{order.items}</td>
                <td className="text-right font-semibold">${order.total}</td>
                <td><StatusBadge status={order.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function AdminCustomerDetail() {
  useEffect(() => {
    document.title = 'Maria Ionescu | Northwind Admin';
  }, []);

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 absolute top-0 left-0 m-2 inline-flex items-center bg-brand px-4 py-2 text-xs font-medium text-white z-30" href="#dashboard-content">Skip to content</a>

      <div className="flex min-h-screen overflow-x-clip" data-dashboard="">
        <Sidebar activeNav="customers" />

        <div className="flex flex-col grow min-w-0">
          <Topbar />

          <main id="dashboard-content" className="grow w-full max-w-[1600px] mx-auto text-brand px-4 py-6 min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8">
            <CustomerDetailHeader />

            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 min-[1200px]:col-span-4 grid gap-6 content-start">
                <ProfileCard />
                <FavouriteProducts />
              </div>
              <div className="col-span-12 min-[1200px]:col-span-8 grid gap-6 content-start">
                <CustomerKpis />
                <SpendingChart />
                <CustomerOrders />
              </div>
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}
