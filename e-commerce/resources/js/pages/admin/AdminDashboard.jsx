import { setAdminSidebarOpen, adminColorClasses } from '../../lib/adminStyles';
import React, { useState, useEffect, useRef, useMemo } from 'react';

const PALETTE = {
  primary: '#2C332F',
  secondary: '#505655',
  success: '#3F7D5A',
  info: '#4F6D7A',
  warning: '#C8963E',
  danger: '#B04A3F',
  accent: '#3F5147',
  dark: '#252525',
  light: '#EFECEC',
  border: '#D9D5D5',
  track: '#E5E1E1'
};

const ADMIN_NAME = 'Andreea Pop';
const ADMIN_ROLE = 'Store manager';

const MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const PRODUCTS = [
  { name: 'Custom Name T-Shirt', sku: 'NW-TS-101', category: 'Apparel', price: '24.90', stock: 342, sold: 1284, revenue: '31,971', status: 'Active', personalization: 'Text + Image', color: 'primary' },
  { name: 'Photo Mug 330ml', sku: 'NW-MG-204', category: 'Home', price: '14.90', stock: 18, sold: 986, revenue: '14,691', status: 'Low stock', personalization: 'Image', color: 'accent' },
  { name: 'Engraved Phone Case', sku: 'NW-PC-310', category: 'Tech', price: '19.90', stock: 156, sold: 742, revenue: '14,766', status: 'Active', personalization: 'Text', color: 'info' },
  { name: 'Personalized Tote Bag', sku: 'NW-TB-118', category: 'Accessories', price: '17.50', stock: 0, sold: 611, revenue: '10,693', status: 'Out of stock', personalization: 'Text + Image', color: 'success' },
  { name: 'Custom Hoodie', sku: 'NW-HD-122', category: 'Apparel', price: '44.90', stock: 97, sold: 534, revenue: '23,977', status: 'Active', personalization: 'Text + Image', color: 'warning' },
  { name: 'Photo Poster A3', sku: 'NW-PS-407', category: 'Home', price: '22.00', stock: 260, sold: 488, revenue: '10,736', status: 'Active', personalization: 'Image', color: 'danger' },
  { name: 'Embroidered Cap', sku: 'NW-CP-133', category: 'Accessories', price: '21.90', stock: 9, sold: 362, revenue: '7,928', status: 'Low stock', personalization: 'Text', color: 'secondary' },
  { name: 'Monogram Notebook', sku: 'NW-NB-512', category: 'Stationery', price: '12.90', stock: 410, sold: 295, revenue: '3,806', status: 'Draft', personalization: 'Text', color: 'dark' }
];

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

const KPI_CARDS = [
  { id: 'kpiRevenue', label: 'Total revenue', value: 48250, display: '48,250', prefix: '$', icon: 'dollar', color: 'primary', trend: 'up', change: '12.4%', variant: 'gradient', format: 'currency', sparkline: [31200, 34100, 29400, 38200, 41800, 39500, 45300, 48250] },
  { id: 'kpiOrders', label: 'Orders', value: 1846, display: '1,846', icon: 'cart', color: 'accent', trend: 'up', change: '8.1%', sparkline: [120, 132, 128, 141, 150, 147, 162, 171] },
  { id: 'kpiCustomers', label: 'New customers', value: 412, display: '412', icon: 'user-plus', color: 'success', trend: 'up', change: '5.6%', sparkline: [32, 28, 35, 41, 38, 44, 47, 52] },
  { id: 'kpiConversion', label: 'Conversion rate', value: 3.42, display: '3.42', decimals: 2, suffix: '%', icon: 'target', color: 'warning', trend: 'down', change: '0.3%', format: 'percent', sparkline: [3.9, 3.8, 3.7, 3.6, 3.7, 3.5, 3.4, 3.42] }
];

const DAILY_TARGET_CHART = {
  type: 'radialBar',
  height: 220,
  colors: ['warning'],
  format: 'percent',
  series: [72],
  labels: ['Daily target'],
  theme: 'dark'
};

const REVENUE_RANGES = [
  { key: '7d', label: '7D' },
  { key: '30d', label: '30D' },
  { key: '12m', label: '12M' }
];

const REVENUE_CHART = {
  type: 'area',
  height: 320,
  colors: ['primary', 'accent'],
  format: 'currency',
  dashed: [0, 6],
  series: [
    { name: 'This period', data: [28400, 31200, 26800, 34500, 38100, 36900, 41200, 39800, 44600, 47300, 51900, 48200] },
    { name: 'Previous period', data: [22100, 24800, 21900, 27600, 30200, 31500, 33800, 32100, 36400, 38900, 41200, 40100] }
  ],
  categories: MONTHS,
  ranges: {
    '7d': {
      categories: WEEK_DAYS,
      series: [
        { name: 'This period', data: [1840, 2210, 1960, 2480, 2930, 3420, 2140] },
        { name: 'Previous period', data: [1520, 1790, 1880, 2050, 2410, 2860, 1990] }
      ]
    },
    '30d': {
      categories: ['Oct 25', 'Oct 28', 'Oct 31', 'Nov 3', 'Nov 6', 'Nov 9', 'Nov 12', 'Nov 15', 'Nov 18', 'Nov 21'],
      series: [
        { name: 'This period', data: [4200, 4650, 5900, 4380, 4910, 5240, 4760, 5620, 6080, 5470] },
        { name: 'Previous period', data: [3800, 3960, 4410, 3720, 4150, 4300, 4020, 4690, 4870, 4510] }
      ]
    },
    '12m': {
      categories: MONTHS,
      series: [
        { name: 'This period', data: [28400, 31200, 26800, 34500, 38100, 36900, 41200, 39800, 44600, 47300, 51900, 48200] },
        { name: 'Previous period', data: [22100, 24800, 21900, 27600, 30200, 31500, 33800, 32100, 36400, 38900, 41200, 40100] }
      ]
    }
  }
};

const CATEGORY_SHARE = [
  { name: 'Apparel', value: 42, amount: '$20.3k', color: 'primary' },
  { name: 'Home', value: 24, amount: '$11.6k', color: 'accent' },
  { name: 'Accessories', value: 17, amount: '$8.2k', color: 'warning' },
  { name: 'Tech', value: 11, amount: '$5.3k', color: 'success' },
  { name: 'Stationery', value: 6, amount: '$2.9k', color: 'info' }
];

const SALES_CATEGORY_CHART = {
  type: 'donut',
  height: 260,
  colors: ['primary', 'accent', 'warning', 'success', 'info'],
  format: 'percent',
  legend: false,
  series: [42, 24, 17, 11, 6],
  labels: ['Apparel', 'Home', 'Accessories', 'Tech', 'Stationery'],
  total: { label: 'Revenue', value: '$48.2k' }
};

const TOP_SHARE = [100, 77, 58, 48, 42];

const PERSONALIZATION_MIX_CHART = {
  type: 'bar',
  height: 300,
  stacked: true,
  colors: ['primary', 'accent', 'warning'],
  format: 'number',
  series: [
    { name: 'Text only', data: [18, 22, 21, 26, 29, 27, 21] },
    { name: 'Image only', data: [14, 16, 15, 19, 22, 20, 15] },
    { name: 'Text + image', data: [10, 12, 13, 15, 18, 16, 13] }
  ],
  categories: WEEK_DAYS
};

const ACTIVITY = [
  { icon: 'cart', color: 'primary', text: (<><strong>Maria Ionescu</strong> placed order #NW-10482</>), time: '2 min ago' },
  { icon: 'palette', color: 'accent', text: (<>New design uploaded for <strong>Custom Hoodie</strong></>), time: '18 min ago' },
  { icon: 'check-circle', color: 'success', text: (<>Design for #NW-10479 was <strong>approved</strong></>), time: '45 min ago' },
  { icon: 'alert-triangle', color: 'warning', text: (<><strong>Photo Mug 330ml</strong> is running low (18 left)</>), time: '1 h ago' },
  { icon: 'truck', color: 'info', text: (<>Order #NW-10480 was <strong>shipped</strong></>), time: '2 h ago' },
  { icon: 'refresh', color: 'danger', text: 'Refund issued for order #NW-10476', time: '5 h ago' }
];

const STATUS_COLORS = {
  'Active': 'success', 'Delivered': 'success', 'Paid': 'success', 'Approved': 'success', 'Published': 'success', 'In stock': 'success', 'Completed': 'success', 'Running': 'success',
  'Shipped': 'info', 'Scheduled': 'info', 'In production': 'info',
  'Processing': 'warning', 'Low stock': 'warning', 'In review': 'warning', 'Pending': 'warning', 'Paused': 'warning',
  'Cancelled': 'danger', 'Out of stock': 'danger', 'Needs changes': 'danger', 'Failed': 'danger', 'Expired': 'danger',
  'Refunded': 'accent', 'VIP': 'primary', 'Returning': 'info', 'New': 'accent',
  'Draft': 'secondary', 'Invited': 'secondary'
};

const ICON_PATHS = {
  'activity': (<polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />),
  'alert-triangle': (<><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>),
  'archive': (<><polyline points="21 8 21 21 3 21 3 8" /><rect x="1" y="3" width="22" height="5" /><line x1="10" y1="12" x2="14" y2="12" /></>),
  'arrow-down-right': (<><line x1="7" y1="7" x2="17" y2="17" /><polyline points="17 7 17 17 7 17" /></>),
  'arrow-right': (<><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>),
  'arrow-up-right': (<><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></>),
  'bell': (<><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></>),
  'calendar': (<><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>),
  'cart': (<><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>),
  'check-circle': (<><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>),
  'chevron-down': (<polyline points="6 9 12 15 18 9" />),
  'dashboard': (<><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></>),
  'dollar': (<><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>),
  'download': (<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></>),
  'external-link': (<><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>),
  'file-text': (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></>),
  'layers': (<><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>),
  'logout': (<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>),
  'megaphone': (<><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></>),
  'menu': (<><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>),
  'message': (<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />),
  'package': (<><line x1="16.5" y1="9.4" x2="7.5" y2="4.21" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>),
  'palette': (<><circle cx="13.5" cy="6.5" r="1.5" /><circle cx="17.5" cy="10.5" r="1.5" /><circle cx="8.5" cy="7.5" r="1.5" /><circle cx="6.5" cy="12.5" r="1.5" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.75 1.5-1.66 0-.43-.17-.83-.44-1.12-.28-.29-.44-.68-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z" /></>),
  'plus': (<><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>),
  'refresh': (<><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></>),
  'search': (<><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>),
  'settings': (<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>),
  'shield': (<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />),
  'tag': (<><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>),
  'target': (<><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>),
  'truck': (<><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>),
  'user': (<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>),
  'user-plus': (<><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></>),
  'users': (<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>),
  'zap': (<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />)
};

// Number formatting used by chart tooltips and axes (same rules as ChartHandler.formatValue)
function formatValue(value, format, compact) {
  const number = Number(value);

  if (value === null || value === undefined || Number.isNaN(number)) {
    return '';
  }

  const options = compact
    ? { notation: 'compact', maximumFractionDigits: 1 }
    : { maximumFractionDigits: 2 };

  if (format === 'currency') {
    return new Intl.NumberFormat('en-US', { ...options, style: 'currency', currency: 'USD' }).format(number);
  }

  const formatted = new Intl.NumberFormat('en-US', options).format(number);

  return format === 'percent' ? formatted + '%' : formatted;
}

function resolveColor(name) {
  if (name.charAt(0) === '#') {
    return name;
  }

  return PALETTE[name] || PALETTE.primary;
}

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

// Defaults for each chart type used on this page (see ChartHandler.getTypeOptions)
function typeOptions(config, type, theme) {
  const series = config.series || [];

  if (config.sparkline) {
    return {
      stroke: { curve: 'smooth', width: type === 'bar' ? 0 : 2 },
      fill: type === 'area'
        ? { type: 'gradient', gradient: { opacityFrom: .45, opacityTo: 0, stops: [0, 100] } }
        : { opacity: 1 },
      plotOptions: { bar: { columnWidth: '60%', borderRadius: 2 } },
      tooltip: {
        fixed: { enabled: false },
        x: { show: false },
        marker: { show: false },
        y: { title: { formatter: () => '' } }
      }
    };
  }

  switch (config.type) {
    case 'area':
      return {
        stroke: { curve: 'smooth', width: 3, dashArray: config.dashed || 0 },
        fill: {
          type: 'gradient',
          gradient: { shadeIntensity: 1, opacityFrom: .35, opacityTo: 0, stops: [0, 95, 100] }
        },
        markers: { size: 0, hover: { size: 5 } }
      };

    case 'bar':
      return {
        plotOptions: {
          bar: {
            horizontal: Boolean(config.horizontal),
            distributed: Boolean(config.distributed),
            borderRadius: 6,
            borderRadiusApplication: 'end',
            borderRadiusWhenStacked: 'last',
            columnWidth: config.stacked ? '45%' : '55%',
            barHeight: '60%'
          }
        },
        states: { hover: { filter: { type: 'darken' } } }
      };

    case 'donut':
      return {
        labels: config.labels || [],
        legend: { position: 'bottom', horizontalAlign: 'center' },
        stroke: { width: 3, colors: ['#FFFFFF'] },
        plotOptions: {
          pie: {
            expandOnClick: true,
            donut: {
              size: '72%',
              labels: {
                show: Boolean(config.total),
                name: { fontSize: '13px', color: theme.mutedColor },
                value: { fontSize: '24px', fontWeight: 700, color: theme.strongColor, formatter: (value) => theme.valueFormatter(value) },
                total: config.total
                  ? { show: true, label: config.total.label, color: theme.mutedColor, formatter: () => config.total.value }
                  : { show: false }
              }
            }
          }
        }
      };

    case 'radialBar':
      return {
        labels: config.labels || [],
        legend: { show: false },
        stroke: { lineCap: 'round' },
        plotOptions: {
          radialBar: {
            hollow: { size: series.length > 1 ? '34%' : '62%' },
            track: { background: theme.trackColor, strokeWidth: '100%', margin: 6 },
            dataLabels: {
              name: { fontSize: '13px', color: theme.mutedColor, offsetY: -6 },
              value: { fontSize: '26px', fontWeight: 700, color: theme.strongColor, offsetY: 6, formatter: (value) => theme.valueFormatter(value) },
              total: config.total
                ? { show: true, label: config.total.label, color: theme.mutedColor, formatter: () => config.total.value }
                : { show: false }
            }
          }
        }
      };

    default:
      return {};
  }
}

// Builds full ApexCharts options from a chart config, the same way ChartHandler.buildOptions does
function chartOptions(config) {
  const type = config.type;
  const format = config.format || 'number';
  const isDark = config.theme === 'dark';
  const theme = {
    mutedColor: isDark ? 'rgba(255, 255, 255, .75)' : PALETTE.secondary,
    strongColor: isDark ? '#FFFFFF' : PALETTE.dark,
    trackColor: isDark ? 'rgba(255, 255, 255, .15)' : PALETTE.track,
    valueFormatter: (value) => formatValue(value, format, false),
    axisFormatter: (value) => formatValue(value, format, true)
  };
  const fontFamily = typeof document !== 'undefined' && document.body
    ? window.getComputedStyle(document.body).fontFamily
    : 'inherit';

  const options = {
    chart: {
      type,
      height: config.height || 300,
      stacked: Boolean(config.stacked),
      fontFamily,
      foreColor: theme.mutedColor,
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
    colors: (config.colors || ['primary']).map((color) => resolveColor(color)),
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
      y: { formatter: theme.valueFormatter }
    },
    xaxis: {
      categories: config.categories || [],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { fontSize: '12px' } }
    },
    yaxis: {
      labels: { formatter: theme.axisFormatter }
    }
  };

  return mergeOptions(options, typeOptions(config, type, theme));
}

// Returns the config with the categories and series of the selected range
function withRange(config, key) {
  const range = config.ranges ? config.ranges[key] : null;

  if (!range) {
    return config;
  }

  return { ...config, series: range.series, categories: range.categories || config.categories };
}

function Icon({ name, size = 20, className }) {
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

  return (
    <span className={'dash-avatar ' + (size ? 'dash-avatar-' + size + ' ' : '') + 'inline-flex items-center justify-center shrink-0 rounded-full font-bold uppercase ' + adminColorClasses(color)} aria-hidden="true">{initials}</span>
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

    if (!barRef.current) {
      return;
    }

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

function RangeSwitch({ items, active, label = 'Date range', onChange }) {
  return (
    <div className="inline-flex inline-flex" role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          className={'inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-primary text-primary hover:bg-primary/10 focus-visible:ring-primary/30 font-semibold ' + (item.key === active ? 'bg-primary text-white' : '')}
          aria-pressed={item.key === active ? 'true' : 'false'}
          onClick={() => onChange(item.key)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function showChartError(element, id, message, error) {
  console.error('Chart #' + id + ': ' + message, error || '');

  element.classList.add('flex', 'items-center', 'justify-center', 'p-4', 'border', 'border-slate-200', 'rounded-lg', 'text-sm', 'text-slate-500');
  element.textContent = 'This chart could not be loaded.';
}

function Chart({ id, options, label, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return undefined;
    }

    // reserve the final height so the page does not jump when the chart is drawn
    element.style.minHeight = options.chart.height + 'px';

    if (typeof window === 'undefined' || !window.ApexCharts) {
      showChartError(element, id, 'ApexCharts is not loaded');
      return undefined;
    }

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
  const isGradient = card.variant === 'gradient';
  const mutedText = isGradient ? 'text-white text-opacity-75' : 'text-body-secondary';
  const sparkOptions = useMemo(() => {
    if (!card.sparkline) {
      return null;
    }

    return chartOptions({
      type: 'area',
      sparkline: true,
      height: 44,
      colors: [isGradient ? 'light' : card.color],
      format: card.format || 'number',
      series: [{ name: card.label, data: card.sparkline }]
    });
  }, [card, isGradient]);

  return (
    <article className={'rounded-2xl border border-slate-200 bg-white shadow-sm dash-card h-full rounded-xl shadow-sm ' + (isGradient ? 'dash-stat-gradient border-0 text-white' : 'border-0')}>
      <div className="p-4 flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="min-w-0">
            <h2 className={'text-sm font-medium mb-1 ' + mutedText}>{card.label}</h2>
            <p className="text-xl font-semibold font-bold mb-0">{(card.prefix || '') + card.display + (card.suffix || '')}</p>
          </div>
          <span className={'inline-flex shrink-0 rounded-lg p-2 ' + (isGradient ? 'bg-white/25 text-white' : '' + adminColorClasses(card.color))}><Icon name={card.icon} size={22} /></span>
        </div>

        <div className="flex items-end justify-between gap-2 mt-auto">
          <p className="text-sm mb-0">
            <span className={'inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full inline-flex items-center gap-1 ' + (isGradient ? 'bg-white/25 text-white' : '' + adminColorClasses(tone))}><Icon name={card.trend === 'up' ? 'arrow-up-right' : 'arrow-down-right'} size={12} /> {card.change}</span>
            {' '}
            <span className={mutedText}>{card.caption || 'vs last month'}</span>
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

function Sidebar({ activeNav }) {
  return (
    <aside className="dashboard-sidebar fixed inset-y-0 left-0 z-40 h-screen min-[992px]:sticky min-[992px]:top-0 self-start shrink-0" tabIndex={-1} id="dashboardSidebar" aria-labelledby="dashboardSidebarLabel" data-bs-theme="dark">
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
        {' '}
        <li className="inline-block mr-2"><a href="/terms" className="text-slate-600 hover:text-slate-900 no-underline">Terms</a></li>
        {' '}
        <li className="inline-block mr-2"><a href="/privacy-policy" className="text-slate-600 hover:text-slate-900 no-underline">Privacy</a></li>
      </ul>
    </footer>
  );
}

function WelcomeBanner() {
  const targetOptions = useMemo(() => chartOptions(DAILY_TARGET_CHART), []);

  return (
    <section className="dash-hero relative overflow-hidden text-white rounded-xl p-6 min-[992px]:p-12 mb-6" aria-labelledby="welcomeTitle">
      <div className="grid grid-cols-12 items-center gap-6">
        <div className="col-span-12 min-[992px]:col-span-8">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase text-warning mb-2"><Icon name="zap" size={16} /> Monday, Nov 23</p>
          <h1 className="text-[2rem] leading-tight mb-2" id="welcomeTitle">Good morning, {ADMIN_NAME.split(' ')[0]}</h1>
          <p className="text-white/75 mb-6">Your store is having a strong day. Here is what needs your attention.</p>

          <ul className="list-none p-0 flex flex-wrap gap-4 mb-6">
            <li className="rounded-full border border-slate-200 border-white/25 bg-white/10 text-sm px-4 py-1"><span className="font-bold">38</span> orders today</li>
            <li className="rounded-full border border-slate-200 border-white/25 bg-white/10 text-sm px-4 py-1"><span className="font-bold">8</span> designs to approve</li>
            <li className="rounded-full border border-slate-200 border-white/25 bg-white/10 text-sm px-4 py-1"><span className="font-bold">$2,140</span> revenue today</li>
          </ul>

          <div className="flex flex-wrap gap-2">
            <a href="/admin/personalizations" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 font-semibold inline-flex items-center gap-2"><Icon name="palette" size={18} /> Review designs</a>
            <a href="/admin/reports" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-white/50 text-white hover:bg-white/10 inline-flex items-center gap-2"><Icon name="download" size={18} /> Daily report</a>
          </div>
        </div>

        <div className="col-span-12 min-[992px]:col-span-4">
          <div className="border border-slate-200 border-white/25 bg-white/10 rounded-xl p-4 text-center">
            <Chart id="dailyTargetChart" options={targetOptions} label="Daily revenue target: 72% reached" />
            <p className="text-sm mb-0">$2,140 of $3,000 daily target</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function KpiCards() {
  return (
    <section className="mb-6" aria-label="Key performance indicators">
      <div className="grid grid-cols-12 gap-6">
        {KPI_CARDS.map((card) => (
          <div className="col-span-12 min-[576px]:col-span-6 col-span-12 min-[1400px]:col-span-3" key={card.id}>
            <StatCard card={card} />
          </div>
        ))}
      </div>
    </section>
  );
}

function RevenueChart() {
  const [range, setRange] = useState('12m');
  const revenueOptions = useMemo(() => chartOptions(withRange(REVENUE_CHART, range)), [range]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm h-full" aria-labelledby="revenueChartTitle">
      <PanelHeader title="Revenue overview" subtitle="Revenue compared with the previous period" id="revenueChartTitle">
        <RangeSwitch items={REVENUE_RANGES} active={range} label="Revenue period" onChange={setRange} />
      </PanelHeader>

      <div className="p-4">
        <dl className="grid grid-cols-12 gap-4 mb-2">
          <div className="col-span-6 col-span-12 min-[768px]:col-span-3">
            <dt className="text-sm font-normal text-slate-500">This period</dt>
            <dd className="text-base font-semibold mb-0">$468.9k</dd>
          </div>
          <div className="col-span-6 col-span-12 min-[768px]:col-span-3">
            <dt className="text-sm font-normal text-slate-500">Previous period</dt>
            <dd className="text-base font-semibold mb-0">$380.6k</dd>
          </div>
          <div className="col-span-6 col-span-12 min-[768px]:col-span-3">
            <dt className="text-sm font-normal text-slate-500">Avg. order value</dt>
            <dd className="text-base font-semibold mb-0">$26.14</dd>
          </div>
          <div className="col-span-6 col-span-12 min-[768px]:col-span-3">
            <dt className="text-sm font-normal text-slate-500">Growth</dt>
            <dd className="text-base font-semibold mb-0 text-success">+23.2%</dd>
          </div>
        </dl>

        <Chart id="revenueChart" options={revenueOptions} label="Area chart of revenue for the current and previous period" />
      </div>
    </section>
  );
}

function SalesByCategory() {
  const categoryOptions = useMemo(() => chartOptions(SALES_CATEGORY_CHART), []);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm h-full" aria-labelledby="salesCategoryTitle">
      <PanelHeader title="Sales by category" subtitle="Share of revenue this month" id="salesCategoryTitle" />

      <div className="p-4">
        <Chart id="salesCategoryChart" options={categoryOptions} label="Donut chart of revenue share by category" />

        <ul className="list-none p-0 grid gap-2 mt-4 mb-0">
          {CATEGORY_SHARE.map((item) => (
            <li className="flex items-center gap-2 text-sm" key={item.name}>
              <span className={'inline-block shrink-0 rounded-full p-1 ' + adminColorClasses(item.color, 'solid')} aria-hidden="true" />
              <span className="grow">{item.name}</span>
              <span className="text-slate-500">{item.amount}</span>
              <span className="font-semibold text-right">{item.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function RecentOrders() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm h-full" aria-labelledby="recentOrdersTitle">
      <PanelHeader title="Recent orders" subtitle="Latest 6 orders across all channels" id="recentOrdersTitle">
        <a href="/admin/orders" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5 text-xs border border-slate-300 text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-300 inline-flex items-center gap-1">View all <Icon name="arrow-right" size={14} /></a>
      </PanelHeader>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm dash-table align-middle mb-0">
          <caption className="sr-only">Recent orders</caption>
          <thead className="bg-slate-50 uppercase text-sm whitespace-nowrap">
            <tr>
              <th scope="col">Order</th>
              <th scope="col">Customer</th>
              <th scope="col" className="hidden min-[768px]:table-cell">Personalization</th>
              <th scope="col" className="text-right">Total</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {ORDERS.slice(0, 6).map((order) => (
              <tr key={order.id}>
                <td>
                  <a href="/admin/order-detail" className="font-semibold no-underline">#{order.id}</a>
                  <span className="block text-sm text-slate-500">{order.date}</span>
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    <Avatar name={order.customer} color={order.color} size="sm" />
                    <span className="whitespace-nowrap">{order.customer}</span>
                  </div>
                </td>
                <td className="hidden min-[768px]:table-cell text-sm text-slate-500">{order.personalization}</td>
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

function TopProducts() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm h-full" aria-labelledby="topProductsTitle">
      <PanelHeader title="Top products" subtitle="By units sold this month" id="topProductsTitle">
        <a href="/admin/products" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5 text-xs border-0 bg-transparent text-primary underline-offset-4 hover:underline no-underline px-0">See all</a>
      </PanelHeader>

      <div className="p-4">
        <ol className="list-none p-0 grid gap-4 mb-0">
          {PRODUCTS.slice(0, 5).map((product, index) => (
            <li key={product.sku}>
              <div className="flex items-center gap-4 mb-2">
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-md bg-primary/10 text-primary px-2 py-1">{index + 1}</span>
                <div className="min-w-0 grow">
                  <p className="text-sm font-semibold truncate mb-0">{product.name}</p>
                  <p className="text-sm text-slate-500 mb-0">{product.sold} sold · ${product.revenue}</p>
                </div>
              </div>
              <ProgressBar value={TOP_SHARE[index]} color={product.color} label={product.name + ' share of top seller'} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function PersonalizationMix() {
  const mixOptions = useMemo(() => chartOptions(PERSONALIZATION_MIX_CHART), []);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm h-full" aria-labelledby="personalizationMixTitle">
      <PanelHeader title="Personalized orders this week" subtitle="Orders split by the type of customization" id="personalizationMixTitle" />

      <div className="p-4">
        <div className="grid grid-cols-12 gap-4 mb-2">
          <div className="col-span-4">
            <p className="text-sm text-slate-500 mb-0">Text only</p>
            <p className="text-base font-semibold mb-0">164</p>
          </div>
          <div className="col-span-4">
            <p className="text-sm text-slate-500 mb-0">Image only</p>
            <p className="text-base font-semibold mb-0">121</p>
          </div>
          <div className="col-span-4">
            <p className="text-sm text-slate-500 mb-0">Text + image</p>
            <p className="text-base font-semibold mb-0">97</p>
          </div>
        </div>

        <Chart id="personalizationMixChart" options={mixOptions} label="Stacked column chart of personalized orders per day" />
      </div>
    </section>
  );
}

function ActivityFeed() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card border-0 rounded-xl shadow-sm h-full" aria-labelledby="activityTitle">
      <PanelHeader title="Activity" subtitle="What happened in the store today" id="activityTitle" />

      <div className="p-4">
        <ul className="list-none p-0 mb-0">
          {ACTIVITY.map((item) => (
            <li className="dash-timeline-item relative flex gap-4 pb-4" key={item.time}>
              <span className={'inline-flex shrink-0 rounded-lg p-2 ' + adminColorClasses(item.color)}><Icon name={item.icon} size={14} /></span>
              <div>
                <p className="text-sm mb-0">{item.text}</p>
                <p className="text-sm text-slate-400 mb-0">{item.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function AdminDashboard() {
  useEffect(() => {
    document.title = 'Dashboard | Northwind Admin';
  }, []);

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 absolute top-0 left-0 m-2 inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/30 px-3 py-1.5 text-xs z-30" href="#dashboard-content">Skip to content</a>

      <div className="flex min-h-screen overflow-x-clip" data-dashboard="">
        <Sidebar activeNav="dashboard" />

        <div className="flex flex-col grow min-w-0">
          <Topbar />

          <main id="dashboard-content" className="grow px-4 py-6 min-[768px]:px-6 min-[1200px]:px-12">
            <WelcomeBanner />
            <KpiCards />

            <div className="grid grid-cols-12 gap-6 mb-6">
              <div className="col-span-12 min-[1200px]:col-span-8">
                <RevenueChart />
              </div>
              <div className="col-span-12 min-[1200px]:col-span-4">
                <SalesByCategory />
              </div>
            </div>

            <div className="grid grid-cols-12 gap-6 mb-6">
              <div className="col-span-12 min-[1200px]:col-span-8">
                <RecentOrders />
              </div>
              <div className="col-span-12 min-[1200px]:col-span-4">
                <TopProducts />
              </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 min-[1200px]:col-span-8">
                <PersonalizationMix />
              </div>
              <div className="col-span-12 min-[1200px]:col-span-4">
                <ActivityFeed />
              </div>
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}
