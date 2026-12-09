import { setAdminSidebarOpen, adminColorClasses } from '../../lib/adminStyles';
import React, { useEffect, useMemo, useRef, useState } from 'react';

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
    track: '#E5E1E1',
};

const ADMIN_NAME = 'Andreea Pop';
const ADMIN_ROLE = 'Store manager';

const MONTHS = [
    'Dec',
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
];
const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const NAV_GROUPS = [
    {
        title: 'Overview',
        items: [
            {
                key: 'dashboard',
                label: 'Dashboard',
                icon: 'dashboard',
                url: '/admin/dashboard',
            },
            {
                key: 'analytics',
                label: 'Analytics',
                icon: 'activity',
                url: '/admin/analytics',
            },
            {
                key: 'reports',
                label: 'Reports',
                icon: 'file-text',
                url: '/admin/reports',
            },
        ],
    },
    {
        title: 'Sales',
        items: [
            {
                key: 'orders',
                label: 'Orders',
                icon: 'cart',
                url: '/admin/orders',
                badge: '12',
            },
            {
                key: 'personalizations',
                label: 'Design approvals',
                icon: 'palette',
                url: '/admin/personalizations',
                badge: '8',
            },
            {
                key: 'customers',
                label: 'Customers',
                icon: 'users',
                url: '/admin/customers',
            },
        ],
    },
    {
        title: 'Catalog',
        items: [
            {
                key: 'products',
                label: 'Products',
                icon: 'package',
                url: '/admin/products',
            },
            {
                key: 'categories',
                label: 'Categories',
                icon: 'layers',
                url: '/admin/categories',
            },
            {
                key: 'inventory',
                label: 'Inventory',
                icon: 'archive',
                url: '/admin/inventory',
            },
        ],
    },
    {
        title: 'Marketing',
        items: [
            {
                key: 'marketing',
                label: 'Campaigns & coupons',
                icon: 'megaphone',
                url: '/admin/marketing',
            },
            {
                key: 'reviews',
                label: 'Reviews',
                icon: 'message',
                url: '/admin/reviews',
            },
        ],
    },
    {
        title: 'Administration',
        items: [
            {
                key: 'team',
                label: 'Team & roles',
                icon: 'shield',
                url: '/admin/team',
            },
            {
                key: 'settings',
                label: 'Settings',
                icon: 'settings',
                url: '/admin/settings',
            },
        ],
    },
];

const NOTIFICATIONS = [
    {
        icon: 'cart',
        color: 'primary',
        title: 'New order #NW-10482',
        meta: '3 items · $86.70',
        time: '2 min ago',
    },
    {
        icon: 'palette',
        color: 'accent',
        title: 'Design waiting for approval',
        meta: 'Custom Hoodie · Alex Popescu',
        time: '18 min ago',
    },
    {
        icon: 'alert-triangle',
        color: 'warning',
        title: 'Low stock: Photo Mug 330ml',
        meta: '18 units left',
        time: '1 h ago',
    },
    {
        icon: 'message',
        color: 'success',
        title: 'New 5-star review',
        meta: 'Custom Name T-Shirt',
        time: '3 h ago',
    },
];

const ANALYTICS_CRUMBS = [
    { label: 'Dashboard', url: '/admin/dashboard' },
    { label: 'Analytics' },
];

const TRAFFIC_CARDS = [
    {
        id: 'statSessions',
        label: 'Sessions',
        value: 58420,
        display: '58,420',
        icon: 'activity',
        color: 'primary',
        trend: 'up',
        change: '14.2%',
        sparkline: [41200, 44100, 46800, 45300, 51200, 53900, 56400, 58420],
    },
    {
        id: 'statVisitors',
        label: 'Unique visitors',
        value: 36912,
        display: '36,912',
        icon: 'users',
        color: 'info',
        trend: 'up',
        change: '9.8%',
        sparkline: [28100, 29400, 30800, 30200, 32900, 34100, 35300, 36912],
    },
    {
        id: 'statBounce',
        label: 'Bounce rate',
        value: 38.6,
        display: '38.6',
        decimals: 1,
        suffix: '%',
        icon: 'refresh',
        color: 'success',
        trend: 'down',
        tone: 'success',
        change: '2.1%',
        caption: 'lower is better',
        sparkline: [44, 43, 42, 41, 41, 40, 39, 38.6],
        format: 'percent',
    },
    {
        id: 'statDuration',
        label: 'Avg. session',
        value: 4.12,
        display: '4.12',
        decimals: 2,
        suffix: ' min',
        icon: 'clock',
        color: 'warning',
        trend: 'up',
        change: '0.4 min',
        sparkline: [3.5, 3.6, 3.7, 3.8, 3.9, 4.0, 4.1, 4.12],
    },
];

const SESSIONS_RANGES = [
    { key: '7d', label: '7D' },
    { key: '12m', label: '12M' },
];

const SESSIONS_CHART = {
    type: 'line',
    height: 340,
    colors: ['primary', 'accent'],
    format: 'number',
    dualAxis: true,
    series: [
        {
            name: 'Sessions',
            type: 'area',
            data: [7420, 8130, 7890, 8560, 9240, 9870, 7310],
        },
        {
            name: 'Orders',
            type: 'line',
            data: [238, 271, 259, 296, 334, 362, 241],
        },
    ],
    categories: WEEK_DAYS,
    ranges: {
        '7d': {
            categories: WEEK_DAYS,
            series: [
                {
                    name: 'Sessions',
                    type: 'area',
                    data: [7420, 8130, 7890, 8560, 9240, 9870, 7310],
                },
                {
                    name: 'Orders',
                    type: 'line',
                    data: [238, 271, 259, 296, 334, 362, 241],
                },
            ],
        },
        '12m': {
            categories: MONTHS,
            series: [
                {
                    name: 'Sessions',
                    type: 'area',
                    data: [
                        142000, 151000, 138000, 164000, 171000, 168000, 182000,
                        176000, 193000, 205000, 221000, 214000,
                    ],
                },
                {
                    name: 'Orders',
                    type: 'line',
                    data: [
                        4120, 4480, 3960, 4870, 5230, 5110, 5540, 5390, 5980,
                        6310, 6870, 6620,
                    ],
                },
            ],
        },
    },
};

const SOURCES = [
    {
        name: 'Organic search',
        value: 38,
        sessions: '22,190',
        color: 'primary',
        icon: 'search',
    },
    {
        name: 'Social media',
        value: 27,
        sessions: '15,773',
        color: 'accent',
        icon: 'instagram',
    },
    {
        name: 'Direct',
        value: 21,
        sessions: '12,268',
        color: 'warning',
        icon: 'globe',
    },
    {
        name: 'Email',
        value: 14,
        sessions: '8,189',
        color: 'success',
        icon: 'mail',
    },
];

const TRAFFIC_SOURCES_CHART = {
    type: 'radialBar',
    height: 260,
    colors: ['primary', 'accent', 'warning', 'success'],
    format: 'percent',
    series: [38, 27, 21, 14],
    labels: ['Organic search', 'Social media', 'Direct', 'Email'],
    total: { label: 'Sessions', value: '58.4k' },
};

const CONVERSION_FUNNEL_CHART = {
    type: 'funnel',
    height: 330,
    colors: ['primary'],
    format: 'number',
    series: [{ name: 'Visitors', data: [36912, 14820, 6340, 2980, 1846] }],
    categories: [
        'Visited store',
        'Viewed product',
        'Opened designer',
        'Added to cart',
        'Purchased',
    ],
};

const HOURS = ['8h', '10h', '12h', '14h', '16h', '18h', '20h', '22h'];

const ORDERS_HEATMAP_CHART = {
    type: 'heatmap',
    height: 330,
    colors: ['primary'],
    format: 'number',
    categories: HOURS,
    series: [
        { name: 'Sun', data: [4, 9, 14, 18, 21, 26, 31, 17] },
        { name: 'Sat', data: [6, 11, 17, 20, 23, 28, 30, 15] },
        { name: 'Fri', data: [8, 13, 19, 16, 18, 24, 22, 12] },
        { name: 'Thu', data: [7, 12, 18, 15, 17, 21, 19, 10] },
        { name: 'Wed', data: [7, 11, 17, 14, 16, 20, 18, 9] },
        { name: 'Tue', data: [6, 10, 15, 13, 15, 18, 17, 8] },
        { name: 'Mon', data: [5, 9, 14, 12, 14, 17, 16, 7] },
    ],
};

const COUNTRIES = [
    {
        code: 'RO',
        name: 'Romania',
        sessions: '24,310',
        orders: 812,
        revenue: '$21,480',
        share: 44,
        color: 'primary',
    },
    {
        code: 'DE',
        name: 'Germany',
        sessions: '9,842',
        orders: 302,
        revenue: '$8,950',
        share: 17,
        color: 'accent',
    },
    {
        code: 'IT',
        name: 'Italy',
        sessions: '7,215',
        orders: 214,
        revenue: '$6,120',
        share: 12,
        color: 'warning',
    },
    {
        code: 'FR',
        name: 'France',
        sessions: '6,033',
        orders: 188,
        revenue: '$5,240',
        share: 10,
        color: 'success',
    },
    {
        code: 'ES',
        name: 'Spain',
        sessions: '4,870',
        orders: 151,
        revenue: '$4,310',
        share: 8,
        color: 'info',
    },
    {
        code: 'UK',
        name: 'United Kingdom',
        sessions: '3,912',
        orders: 117,
        revenue: '$3,580',
        share: 7,
        color: 'secondary',
    },
];

const DEVICES = [
    {
        name: 'Mobile',
        icon: 'smartphone',
        value: 64,
        conversion: '2.9%',
        color: 'primary',
    },
    {
        name: 'Desktop',
        icon: 'monitor',
        value: 29,
        conversion: '4.6%',
        color: 'accent',
    },
    {
        name: 'Tablet',
        icon: 'smartphone',
        value: 7,
        conversion: '3.1%',
        color: 'warning',
    },
];

const DEVICE_SPLIT_CHART = {
    type: 'pie',
    height: 220,
    colors: ['primary', 'accent', 'warning'],
    format: 'percent',
    legend: false,
    series: [64, 29, 7],
    labels: ['Mobile', 'Desktop', 'Tablet'],
};

const ICON_PATHS = {
    activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
    'alert-triangle': (
        <>
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
        </>
    ),
    archive: (
        <>
            <polyline points="21 8 21 21 3 21 3 8" />
            <rect x="1" y="3" width="22" height="5" />
            <line x1="10" y1="12" x2="14" y2="12" />
        </>
    ),
    'arrow-down-right': (
        <>
            <line x1="7" y1="7" x2="17" y2="17" />
            <polyline points="17 7 17 17 7 17" />
        </>
    ),
    'arrow-up-right': (
        <>
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
        </>
    ),
    bell: (
        <>
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </>
    ),
    calendar: (
        <>
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
        </>
    ),
    cart: (
        <>
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </>
    ),
    'chevron-down': <polyline points="6 9 12 15 18 9" />,
    clock: (
        <>
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
        </>
    ),
    dashboard: (
        <>
            <rect x="3" y="3" width="7" height="9" rx="1" />
            <rect x="14" y="3" width="7" height="5" rx="1" />
            <rect x="14" y="12" width="7" height="9" rx="1" />
            <rect x="3" y="16" width="7" height="5" rx="1" />
        </>
    ),
    download: (
        <>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
        </>
    ),
    'external-link': (
        <>
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
        </>
    ),
    'file-text': (
        <>
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
        </>
    ),
    globe: (
        <>
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </>
    ),
    instagram: (
        <>
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </>
    ),
    layers: (
        <>
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
        </>
    ),
    logout: (
        <>
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
        </>
    ),
    mail: (
        <>
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
        </>
    ),
    megaphone: (
        <>
            <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </>
    ),
    menu: (
        <>
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
        </>
    ),
    message: (
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    ),
    monitor: (
        <>
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
        </>
    ),
    package: (
        <>
            <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
        </>
    ),
    palette: (
        <>
            <circle cx="13.5" cy="6.5" r="1.5" />
            <circle cx="17.5" cy="10.5" r="1.5" />
            <circle cx="8.5" cy="7.5" r="1.5" />
            <circle cx="6.5" cy="12.5" r="1.5" />
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.75 1.5-1.66 0-.43-.17-.83-.44-1.12-.28-.29-.44-.68-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z" />
        </>
    ),
    plus: (
        <>
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
        </>
    ),
    refresh: (
        <>
            <polyline points="23 4 23 10 17 10" />
            <polyline points="1 20 1 14 7 14" />
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </>
    ),
    search: (
        <>
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </>
    ),
    settings: (
        <>
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </>
    ),
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    smartphone: (
        <>
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
            <line x1="12" y1="18" x2="12.01" y2="18" />
        </>
    ),
    tag: (
        <>
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
            <line x1="7" y1="7" x2="7.01" y2="7" />
        </>
    ),
    user: (
        <>
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
        </>
    ),
    'user-plus': (
        <>
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="8.5" cy="7" r="4" />
            <line x1="20" y1="8" x2="20" y2="14" />
            <line x1="23" y1="11" x2="17" y2="11" />
        </>
    ),
    users: (
        <>
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </>
    ),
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
        return new Intl.NumberFormat('en-US', {
            ...options,
            style: 'currency',
            currency: 'USD',
        }).format(number);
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
    return (
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
}

// Deep merge of plain objects; arrays and other values from source replace the target value
function mergeOptions(target, source) {
    const result = { ...target };

    Object.keys(source).forEach((key) => {
        const value = source[key];
        const isObject =
            value !== null &&
            typeof value === 'object' &&
            !Array.isArray(value);
        const targetIsObject =
            result[key] !== null &&
            typeof result[key] === 'object' &&
            !Array.isArray(result[key]);

        result[key] =
            isObject && targetIsObject
                ? mergeOptions(result[key], value)
                : value;
    });

    return result;
}

// Defaults for each chart type used on this page (see ChartHandler.getTypeOptions)
function typeOptions(config, type, theme) {
    const series = config.series || [];

    if (config.sparkline) {
        return {
            stroke: { curve: 'smooth', width: type === 'bar' ? 0 : 2 },
            fill:
                type === 'area'
                    ? {
                          type: 'gradient',
                          gradient: {
                              opacityFrom: 0.45,
                              opacityTo: 0,
                              stops: [0, 100],
                          },
                      }
                    : { opacity: 1 },
            plotOptions: { bar: { columnWidth: '60%', borderRadius: 2 } },
            tooltip: {
                fixed: { enabled: false },
                x: { show: false },
                marker: { show: false },
                y: { title: { formatter: () => '' } },
            },
        };
    }

    switch (config.type) {
        case 'line': {
            const lastIndex = series.length - 1;
            const options = {
                stroke: {
                    curve: 'smooth',
                    width: series.map((item) =>
                        item.type === 'column' ? 0 : 3,
                    ),
                },
                fill: {
                    type: series.map((item) =>
                        item.type === 'area' ? 'gradient' : 'solid',
                    ),
                    opacity: series.map((item) =>
                        item.type === 'area' ? 0.3 : 1,
                    ),
                    gradient: {
                        opacityFrom: 0.35,
                        opacityTo: 0,
                        stops: [0, 100],
                    },
                },
                plotOptions: {
                    bar: {
                        columnWidth: '50%',
                        borderRadius: 5,
                        borderRadiusApplication: 'end',
                    },
                },
                markers: { size: 0, hover: { size: 5 } },
            };

            // first series on the left axis, last series on a second axis to the right
            if (config.dualAxis && series.length > 1) {
                options.yaxis = series.map((item, index) => ({
                    seriesName:
                        index === lastIndex ? item.name : series[0].name,
                    opposite: index === lastIndex,
                    show: index === 0 || index === lastIndex,
                    labels: { formatter: theme.axisFormatter },
                }));
            }

            return options;
        }

        case 'funnel':
            return {
                plotOptions: {
                    bar: {
                        horizontal: true,
                        isFunnel: true,
                        borderRadius: 4,
                        barHeight: '82%',
                    },
                },
                dataLabels: {
                    enabled: true,
                    formatter: (value, context) =>
                        context.w.globals.labels[context.dataPointIndex] +
                        ': ' +
                        theme.valueFormatter(value),
                    dropShadow: { enabled: false },
                    style: { fontSize: '12px', fontWeight: 600 },
                },
                legend: { show: false },
                grid: { show: false },
                yaxis: { labels: { show: false } },
            };

        case 'pie':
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
                                name: {
                                    fontSize: '13px',
                                    color: theme.mutedColor,
                                },
                                value: {
                                    fontSize: '24px',
                                    fontWeight: 700,
                                    color: theme.strongColor,
                                    formatter: (value) =>
                                        theme.valueFormatter(value),
                                },
                                total: config.total
                                    ? {
                                          show: true,
                                          label: config.total.label,
                                          color: theme.mutedColor,
                                          formatter: () => config.total.value,
                                      }
                                    : { show: false },
                            },
                        },
                    },
                },
            };

        case 'radialBar':
            return {
                labels: config.labels || [],
                legend: { show: false },
                stroke: { lineCap: 'round' },
                plotOptions: {
                    radialBar: {
                        hollow: { size: series.length > 1 ? '34%' : '62%' },
                        track: {
                            background: theme.trackColor,
                            strokeWidth: '100%',
                            margin: 6,
                        },
                        dataLabels: {
                            name: {
                                fontSize: '13px',
                                color: theme.mutedColor,
                                offsetY: -6,
                            },
                            value: {
                                fontSize: '26px',
                                fontWeight: 700,
                                color: theme.strongColor,
                                offsetY: 6,
                                formatter: (value) =>
                                    theme.valueFormatter(value),
                            },
                            total: config.total
                                ? {
                                      show: true,
                                      label: config.total.label,
                                      color: theme.mutedColor,
                                      formatter: () => config.total.value,
                                  }
                                : { show: false },
                        },
                    },
                },
            };

        case 'heatmap':
            return {
                legend: { show: false },
                stroke: { width: 3, colors: ['#FFFFFF'] },
                plotOptions: {
                    heatmap: {
                        radius: 6,
                        enableShades: true,
                        shadeIntensity: 0.65,
                    },
                },
                grid: { padding: { left: 0, right: 0 } },
                yaxis: { labels: { formatter: (value) => value } },
            };

        default:
            return {};
    }
}

// Builds full ApexCharts options from a chart config, the same way ChartHandler.buildOptions does
function chartOptions(config) {
    const type = config.type === 'funnel' ? 'bar' : config.type;
    const format = config.format || 'number';
    const isDark = config.theme === 'dark';
    const theme = {
        mutedColor: isDark ? 'rgba(255, 255, 255, .75)' : PALETTE.secondary,
        strongColor: isDark ? '#FFFFFF' : PALETTE.dark,
        trackColor: isDark ? 'rgba(255, 255, 255, .15)' : PALETTE.track,
        valueFormatter: (value) => formatValue(value, format, false),
        axisFormatter: (value) => formatValue(value, format, true),
    };
    const fontFamily =
        typeof document !== 'undefined' && document.body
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
                dynamicAnimation: { enabled: true, speed: 450 },
            },
        },
        series: config.series,
        colors: (config.colors || ['primary']).map((color) =>
            resolveColor(color),
        ),
        dataLabels: { enabled: false },
        legend: {
            show: config.legend !== false && !config.sparkline,
            position: 'top',
            horizontalAlign: 'left',
            fontWeight: 500,
            itemMargin: { horizontal: 10, vertical: 4 },
        },
        grid: {
            borderColor: PALETTE.border,
            strokeDashArray: 4,
            padding: { left: 8, right: 8 },
            xaxis: { lines: { show: false } },
        },
        tooltip: {
            theme: 'light',
            y: { formatter: theme.valueFormatter },
        },
        xaxis: {
            categories: config.categories || [],
            axisBorder: { show: false },
            axisTicks: { show: false },
            labels: { style: { fontSize: '12px' } },
        },
        yaxis: {
            labels: { formatter: theme.axisFormatter },
        },
    };

    return mergeOptions(options, typeOptions(config, type, theme));
}

// Returns the config with the categories and series of the selected range
function withRange(config, key) {
    const range = config.ranges ? config.ranges[key] : null;

    if (!range) {
        return config;
    }

    return {
        ...config,
        series: range.series,
        categories: range.categories || config.categories,
    };
}

function Icon({ name, size = 20, className }) {
    return (
        <svg
            className={className}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
        >
            {ICON_PATHS[name] || null}
        </svg>
    );
}

function Avatar({ name, color = 'primary', size = '' }) {
    const initials = (name || '')
        .split(' ')
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join('');

    return (
        <span
            className={
                'dash-avatar ' +
                (size ? 'dash-avatar-' + size + ' ' : '') +
                'inline-flex items-center justify-center shrink-0 rounded-full font-bold uppercase ' +
                adminColorClasses(color)
            }
            aria-hidden="true"
        >
            {initials}
        </span>
    );
}

function PageHeading({ title, subtitle, crumbs = [], children }) {
    return (
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
                {crumbs.length > 0 && (
                    <nav aria-label="Breadcrumb">
                        <ol className="flex flex-wrap items-center gap-2 text-xs mb-2">
                            {crumbs.map((crumb) =>
                                crumb.url ? (
                                    <li
                                        className="text-brand-muted after:ms-2 after:text-brand-muted/60 after:content-['/']"
                                        key={crumb.label}
                                    >
                                        <a
                                            href={crumb.url}
                                            className="text-brand-muted transition-colors hover:text-brand no-underline"
                                        >
                                            {crumb.label}
                                        </a>
                                    </li>
                                ) : (
                                    <li
                                        className="text-brand font-medium"
                                        aria-current="page"
                                        key={crumb.label}
                                    >
                                        {crumb.label}
                                    </li>
                                ),
                            )}
                        </ol>
                    </nav>
                )}
                <h1 className="font-display text-3xl leading-tight tracking-tight text-brand mb-1 min-[768px]:text-4xl">{title}</h1>
                {subtitle && (
                    <p className="text-brand-muted mb-0">{subtitle}</p>
                )}
            </div>
            {children && (
                <div className="flex flex-wrap gap-2">{children}</div>
            )}
        </div>
    );
}

function PanelHeader({ title, subtitle, id, children }) {
    return (
        <div className="border-b border-brand/10 px-6 py-5 flex flex-wrap items-center justify-between gap-3">
            <div>
                <h2 className="font-display text-xl leading-tight text-brand mb-0" id={id || undefined}>
                    {title}
                </h2>
                {subtitle && (
                    <p className="mt-1 text-sm text-brand-muted mb-0">{subtitle}</p>
                )}
            </div>
            {children && (
                <div className="flex items-center flex-wrap gap-2">
                    {children}
                </div>
            )}
        </div>
    );
}

function ProgressBar({
    value,
    color = 'primary',
    label = 'Progress',
    className = '',
}) {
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
        <div
            className={'h-2 w-full overflow-hidden bg-brand-light ' + className}
            role="progressbar"
            aria-label={label}
            aria-valuenow={value}
            aria-valuemin="0"
            aria-valuemax="100"
        >
            <div
                className={'h-full transition-all ' + adminColorClasses(color, 'solid')}
                ref={barRef}
            />
        </div>
    );
}

function RangeSwitch({ items, active, label = 'Date range', onChange }) {
    return (
        <div className="inline-flex" role="group" aria-label={label}>
            {items.map((item) => (
                <button
                    key={item.key}
                    type="button"
                    className={
                        'inline-flex items-center justify-center border h-8 px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ' +
                        (item.key === active ? 'border-brand bg-brand text-white' : 'border-brand/15 bg-white text-brand-muted hover:text-brand')
                    }
                    aria-pressed={item.key === active ? 'true' : 'false'}
                    onClick={() => onChange(item.key)}
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
}

function showChartError(element, id, message, error, isCompact) {
    console.error('Chart #' + id + ': ' + message, error || '');

    // small charts (sparklines) get a short message that fits inside the stat card
    if (isCompact) {
        element.classList.add(
            'flex',
            'items-center',
            'justify-center',
            'text-[10px]',
            'leading-tight',
            'text-center',
            'opacity-60',
        );
        element.textContent = 'Chart unavailable';
        return;
    }

    element.classList.add(
        'flex',
        'items-center',
        'justify-center',
        'p-4',
        'border',
        'border-brand/10',
        'text-sm',
        'text-brand-muted',
    );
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
        const isCompact = options.chart.height < 80;

        let chart = null;
        let isCancelled = false;

        // load ApexCharts only in the browser, when a chart is mounted
        import('apexcharts')
            .then(({ default: ApexCharts }) => {
                if (isCancelled) {
                    return;
                }

                try {
                    chart = new ApexCharts(element, options);
                    chart
                        .render()
                        .catch((error) =>
                            showChartError(
                                element,
                                id,
                                'chart could not be rendered',
                                error,
                                isCompact,
                            ),
                        );
                } catch (error) {
                    showChartError(element, id, 'chart could not be rendered', error, isCompact);
                }
            })
            .catch((error) => showChartError(element, id, 'ApexCharts could not be loaded', error, isCompact));

        return () => {
            isCancelled = true;

            if (chart) {
                chart.destroy();
            }
        };
    }, [id, options]);

    return (
        <div
            id={id}
            className={'dash-chart ' + (className || '')}
            role="img"
            aria-label={label}
            ref={ref}
        />
    );
}

const TREND_TEXT = {
    success: 'text-success',
    danger: 'text-danger',
    warning: 'text-warning',
    info: 'text-info',
};

function StatCard({ card }) {
    const tone = card.tone || (card.trend === 'up' ? 'success' : 'danger');
    const sparkOptions = useMemo(() => {
        if (!card.sparkline) {
            return null;
        }

        return chartOptions({
            type: 'area',
            sparkline: true,
            height: 44,
            colors: [card.color],
            format: card.format || 'number',
            series: [{ name: card.label, data: card.sparkline }],
        });
    }, [card]);

    return (
        <article className="border border-brand/10 bg-white text-brand h-full">
            <div className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-3 gap-4">
                    <h2 className="text-sm text-brand-muted mb-0">
                        {card.label}
                    </h2>
                    <span className="shrink-0 text-brand-muted">
                        <Icon name={card.icon} size={18} />
                    </span>
                </div>
                <p className="font-display text-3xl tabular-nums mb-4">
                    {(card.prefix || '') +
                        card.display +
                        (card.suffix || '')}
                </p>

                <div className="flex items-end justify-between mt-auto gap-2">
                    <p className="text-xs text-brand-muted mb-0">
                        <span
                            className={
                                'inline-flex items-center gap-1 font-medium ' +
                                (TREND_TEXT[tone] || 'text-brand')
                            }
                        >
                            <Icon
                                name={
                                    card.trend === 'up'
                                        ? 'arrow-up-right'
                                        : 'arrow-down-right'
                                }
                                size={14}
                            />{' '}
                            {card.change}
                        </span>{' '}
                        {card.caption || 'vs last month'}
                    </p>
                    {sparkOptions && (
                        <div className="dash-sparkline shrink-0 overflow-hidden">
                            <Chart
                                id={card.id + 'Spark'}
                                options={sparkOptions}
                                label={card.label + ' trend'}
                                className="min-h-0 h-full"
                            />
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}

function Sidebar({ activeNav }) {
    return (
        <aside
            className="dashboard-sidebar border-e border-brand/10 bg-white text-brand fixed inset-y-0 left-0 z-40 h-screen min-[992px]:sticky min-[992px]:top-0 self-start shrink-0"
            tabIndex={-1}
            id="dashboardSidebar"
            aria-labelledby="dashboardSidebarLabel"
            data-bs-theme="dark"
        >
            <div className="dashboard-sidebar-inner flex flex-col h-full overflow-y-auto">
                <div className="flex items-center justify-between px-6 pt-6 pb-4">
                    <a
                        href="/admin/dashboard"
                        className="font-display text-xl tracking-tight no-underline inline-flex items-center gap-3 text-brand m-0 p-0"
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
                            <span className="inline-flex items-center px-2 py-0.5 font-body text-[10px] font-semibold tracking-[0.18em] uppercase align-middle ms-2 bg-brand-light text-brand">
                                Admin
                            </span>
                        </span>
                    </a>
                    <button
                        type="button"
                        className="inline-flex items-center justify-center p-2 text-brand-muted transition-colors hover:bg-brand-light/60 hover:text-brand after:content-['×'] after:text-xl after:leading-none min-[992px]:hidden"
                        onClick={() => setAdminSidebarOpen(false)}
                        aria-label="Close menu"
                    />
                </div>

                <nav className="grow px-4 pb-4" aria-label="Dashboard">
                    {NAV_GROUPS.map((group, groupIndex) => (
                        <React.Fragment key={group.title}>
                            <p
                                className="text-xs font-medium text-brand-muted mx-3 mt-4 mb-2"
                                id={'navGroup' + (groupIndex + 1)}
                            >
                                {group.title}
                            </p>
                            <ul
                                className="flex gap-1 flex-col mb-4"
                                aria-labelledby={'navGroup' + (groupIndex + 1)}
                            >
                                {group.items.map((item) => {
                                    const isActive = item.key === activeNav;

                                    return (
                                        <li className="list-none" key={item.key}>
                                            <a
                                                href={item.url}
                                                className={
                                                    'flex items-center gap-3 px-3 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand ' +
                                                    (isActive
                                                        ? 'bg-brand-light/70 font-medium text-brand shadow-[inset_2px_0_0_var(--color-brand)]'
                                                        : 'text-brand-muted hover:bg-brand-background hover:text-brand')
                                                }
                                                aria-current={
                                                    isActive
                                                        ? 'page'
                                                        : undefined
                                                }
                                            >
                                                <Icon
                                                    name={item.icon}
                                                    size={18}
                                                />
                                                <span className="grow">
                                                    {item.label}
                                                </span>
                                                {item.badge && (
                                                    <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium tabular-nums bg-brand text-white">
                                                        {item.badge}
                                                    </span>
                                                )}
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
                        <p className="text-xs text-brand-muted mb-3">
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
                            <p className="text-sm font-medium text-brand truncate mb-0">
                                {ADMIN_NAME}
                            </p>
                            <p className="text-xs text-brand-muted truncate mb-0">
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

function Topbar() {
    return (
        <header className="sticky top-0 z-20 border-b border-brand/10 bg-white/90 backdrop-blur px-4 min-[768px]:px-6 min-[1200px]:px-12 py-3">
            <div className="flex items-center min-[768px]:gap-4 gap-2">
                <button
                    type="button"
                    className="inline-flex items-center justify-center p-2 text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand min-[992px]:hidden"
                    onClick={() => setAdminSidebarOpen(true)}
                    aria-label="Open menu"
                >
                    <Icon name="menu" size={20} />
                </button>

                <form
                    className="hidden min-[768px]:block w-full max-w-md"
                    role="search"
                    action="/admin/orders"
                >
                    <label
                        htmlFor="dashboardSearch"
                        className="sr-only"
                    >
                        Search orders, products, customers
                    </label>
                    <div className="relative">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted">
                            <Icon name="search" size={16} />
                        </span>
                        <input
                            type="search"
                            className="h-10 w-full border border-brand/10 bg-brand-background/70 pl-10 pr-3 text-sm text-brand outline-none transition-colors placeholder:text-brand-muted/70 focus:border-brand focus:bg-white"
                            id="dashboardSearch"
                            name="q"
                            placeholder="Search orders, products, customers..."
                        />
                    </div>
                </form>

                <div className="flex items-center min-[768px]:gap-2 ms-auto gap-1">
                    <span className="hidden min-[1200px]:inline-flex items-center gap-2 whitespace-nowrap text-sm text-brand-muted me-2">
                        <Icon name="calendar" size={16} /> Mon, Nov 23, 2026
                    </span>

                    <div className="group relative">
                        <button
                            type="button"
                            className="inline-flex h-10 items-center justify-center gap-2 bg-brand px-4 text-xs font-medium tracking-[0.12em] uppercase text-white transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            <Icon name="plus" size={16} />{' '}
                            <span className="hidden min-[576px]:inline">Create</span>
                        </button>
                        <ul className="absolute right-0 top-full z-50 hidden min-w-48 border border-brand/10 bg-white p-2 text-brand shadow-sm group-hover:block focus-within:block">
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
                                className="dashboard-dot absolute top-0 right-0 mt-2 me-2 rounded-full border-2 border-white bg-accent"
                                aria-hidden="true"
                            />
                        </button>
                        <div className="absolute right-0 top-full z-50 hidden border border-brand/10 bg-white text-brand shadow-sm group-hover:block focus-within:block dashboard-notifications">
                            <div className="flex items-center justify-between px-4 py-3 border-b border-brand/10">
                                <p className="font-semibold mb-0">
                                    Notifications
                                </p>
                                <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-accent/10 text-accent">
                                    4 new
                                </span>
                            </div>
                            <ul className="list-none p-0 mb-0">
                                {NOTIFICATIONS.map((item) => (
                                    <li key={item.title}>
                                        <a
                                            href="#"
                                            className="flex w-full gap-4 px-4 py-3 text-sm text-brand whitespace-normal transition-colors hover:bg-brand-light/60"
                                        >
                                            <span
                                                className={
                                                    'inline-flex bg- shrink-0 p-2' +
                                                    item.color +
                                                    '-subtle text-' +
                                                    item.color +
                                                    '-emphasis'
                                                }
                                            >
                                                <Icon
                                                    name={item.icon}
                                                    size={16}
                                                />
                                            </span>
                                            <span className="min-w-0">
                                                <span className="block text-sm font-semibold">
                                                    {item.title}
                                                </span>
                                                <span className="block text-sm text-brand-muted">
                                                    {item.meta}
                                                </span>
                                                <span className="block text-sm text-brand-muted/70">
                                                    {item.time}
                                                </span>
                                            </span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <a
                                href="#"
                                className="block text-center text-xs font-medium tracking-[0.12em] uppercase text-brand border-t border-brand/10 py-3 no-underline transition-colors hover:bg-brand-light/60"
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
                            <span className="hidden min-[1200px]:inline whitespace-nowrap text-sm font-medium">
                                {ADMIN_NAME}
                            </span>
                            <span className="hidden min-[1200px]:inline">
                                <Icon name="chevron-down" size={16} />
                            </span>
                        </button>
                        <ul className="absolute right-0 top-full z-50 hidden min-w-48 border border-brand/10 bg-white p-2 text-brand shadow-sm group-hover:block focus-within:block">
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

function Footer() {
    return (
        <footer className="border-t border-brand/10 px-4 min-[1200px]:px-12 py-4 flex flex-wrap justify-between gap-2 text-xs text-brand-muted">
            <p className="mb-0">
                © 2026 Northwind Admin. All rights reserved.
            </p>
            <ul className="flex list-none flex-wrap p-0 mb-0">
                <li className="inline-block mr-2">
                    <a
                        href="/"
                        className="text-brand-muted transition-colors hover:text-brand no-underline"
                    >
                        Storefront
                    </a>
                </li>{' '}
                <li className="inline-block mr-2">
                    <a
                        href="/terms"
                        className="text-brand-muted transition-colors hover:text-brand no-underline"
                    >
                        Terms
                    </a>
                </li>{' '}
                <li className="inline-block mr-2">
                    <a
                        href="/privacy-policy"
                        className="text-brand-muted transition-colors hover:text-brand no-underline"
                    >
                        Privacy
                    </a>
                </li>
            </ul>
        </footer>
    );
}

function AnalyticsToolbar() {
    return (
        <PageHeading
            title="Analytics"
            subtitle="Traffic, conversion and buying behaviour for your store"
            crumbs={ANALYTICS_CRUMBS}
        >
            <label htmlFor="analyticsPeriod" className="sr-only">
                Reporting period
            </label>
            <div className="relative">
                <select
                    className="appearance-none border border-brand/15 bg-white py-2.5 pl-4 pr-10 text-sm text-brand outline-none transition-colors focus:border-brand"
                    id="analyticsPeriod"
                    name="period"
                    defaultValue="30d"
                >
                    <option value="7d">Last 7 days</option>
                    <option value="30d">Last 30 days</option>
                    <option value="90d">Last 90 days</option>
                    <option value="12m">Last 12 months</option>
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted">
                    <Icon name="chevron-down" size={16} />
                </span>
            </div>
            <a
                href="/admin/reports"
                className="tracking-[0.12em] uppercase text-xs inline-flex items-center justify-center gap-2 border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-brand/15 bg-white px-4 py-2.5 text-brand hover:bg-brand-light/60 inline-flex items-center gap-2"
            >
                <Icon name="download" size={16} /> Export
            </a>
        </PageHeading>
    );
}

function TrafficStats() {
    return (
        <section className="mb-6" aria-label="Traffic indicators">
            <div className="grid grid-cols-12 gap-6">
                {TRAFFIC_CARDS.map((card) => (
                    <div className="col-span-12 min-[576px]:col-span-6 col-span-12 min-[1400px]:col-span-3" key={card.id}>
                        <StatCard card={card} />
                    </div>
                ))}
            </div>
        </section>
    );
}

function SessionsChart() {
    const [range, setRange] = useState('7d');
    const sessionsOptions = useMemo(
        () => chartOptions(withRange(SESSIONS_CHART, range)),
        [range],
    );

    return (
        <section
            className="border border-brand/10 bg-white text-brand h-full"
            aria-labelledby="sessionsChartTitle"
        >
            <PanelHeader
                title="Sessions vs. orders"
                subtitle="How traffic turns into orders"
                id="sessionsChartTitle"
            >
                <RangeSwitch
                    items={SESSIONS_RANGES}
                    active={range}
                    label="Sessions period"
                    onChange={setRange}
                />
            </PanelHeader>

            <div className="p-6">
                <Chart
                    id="sessionsChart"
                    options={sessionsOptions}
                    label="Combined chart of sessions and orders"
                />
            </div>
        </section>
    );
}

function TrafficSources() {
    const sourcesOptions = useMemo(
        () => chartOptions(TRAFFIC_SOURCES_CHART),
        [],
    );

    return (
        <section
            className="border border-brand/10 bg-white text-brand h-full"
            aria-labelledby="trafficSourcesTitle"
        >
            <PanelHeader
                title="Traffic sources"
                subtitle="Share of sessions by channel"
                id="trafficSourcesTitle"
            />

            <div className="p-6">
                <Chart
                    id="trafficSourcesChart"
                    options={sourcesOptions}
                    label="Radial chart of traffic share by channel"
                />

                <ul className="list-none p-0 grid mt-4 mb-0 gap-2">
                    {SOURCES.map((source) => (
                        <li
                            className="flex items-center text-sm gap-2"
                            key={source.name}
                        >
                            <span
                                className={
                                    'inline-flex bg- shrink-0 p-1' +
                                    source.color +
                                    '-subtle text-' +
                                    source.color +
                                    '-emphasis'
                                }
                            >
                                <Icon name={source.icon} size={12} />
                            </span>
                            <span className="grow">{source.name}</span>
                            <span className="text-brand-muted">
                                {source.sessions}
                            </span>
                            <span className="font-semibold text-right">
                                {source.value}%
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function ConversionFunnel() {
    const funnelOptions = useMemo(
        () => chartOptions(CONVERSION_FUNNEL_CHART),
        [],
    );

    return (
        <section
            className="border border-brand/10 bg-white text-brand h-full"
            aria-labelledby="conversionFunnelTitle"
        >
            <PanelHeader
                title="Conversion funnel"
                subtitle="From visit to completed order"
                id="conversionFunnelTitle"
            />

            <div className="p-6">
                <Chart
                    id="conversionFunnelChart"
                    options={funnelOptions}
                    label="Funnel chart from visit to purchase"
                />

                <p className="text-sm text-brand-muted mt-2 mb-0">
                    Overall conversion:{' '}
                    <span className="font-semibold text-brand">5.0%</span> ·
                    Designer to cart:{' '}
                    <span className="font-semibold text-brand">47%</span>
                </p>
            </div>
        </section>
    );
}

function OrdersHeatmap() {
    const heatmapOptions = useMemo(
        () => chartOptions(ORDERS_HEATMAP_CHART),
        [],
    );

    return (
        <section
            className="border border-brand/10 bg-white text-brand h-full"
            aria-labelledby="ordersHeatmapTitle"
        >
            <PanelHeader
                title="Peak ordering hours"
                subtitle="Average orders by weekday and hour"
                id="ordersHeatmapTitle"
            />

            <div className="p-6">
                <Chart
                    id="ordersHeatmapChart"
                    options={heatmapOptions}
                    label="Heatmap of orders by weekday and hour"
                />
            </div>
        </section>
    );
}

function TopCountries() {
    return (
        <section
            className="border border-brand/10 bg-white text-brand h-full"
            aria-labelledby="topCountriesTitle"
        >
            <PanelHeader
                title="Top countries"
                subtitle="Where your customers order from"
                id="topCountriesTitle"
            />

            <div className="overflow-x-auto">
                <table className="dash-table mb-0 w-full text-left text-sm align-middle [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium [&_td]:px-5 [&_td]:py-4 [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0">
                    <caption className="sr-only">
                        Sessions, orders and revenue by country
                    </caption>
                    <thead className="border-b border-brand/10 text-xs text-brand-muted whitespace-nowrap">
                        <tr>
                            <th scope="col">Country</th>
                            <th scope="col" className="text-right">
                                Sessions
                            </th>
                            <th scope="col" className="text-right">
                                Orders
                            </th>
                            <th scope="col" className="text-right">
                                Revenue
                            </th>
                            <th scope="col" className="w-1/4">
                                Share
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {COUNTRIES.map((country) => (
                            <tr className="transition-colors hover:bg-brand-background/70" key={country.code}>
                                <th scope="row" className="font-normal">
                                    <span className="inline-flex items-center gap-2">
                                        <span
                                            className={
                                                'inline-flex items-center px-3 py-1.5 text-xs font-medium whitespace-nowrap ' + adminColorClasses(country.color)
                                            }
                                        >
                                            {country.code}
                                        </span>
                                        {country.name}
                                    </span>
                                </th>
                                <td className="text-right">{country.sessions}</td>
                                <td className="text-right">{country.orders}</td>
                                <td className="font-semibold text-right">
                                    {country.revenue}
                                </td>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <ProgressBar
                                            value={country.share}
                                            color={country.color}
                                            label={
                                                country.name + ' revenue share'
                                            }
                                            className="grow"
                                        />
                                        <span className="w-10 shrink-0 text-sm text-right">
                                            {country.share}%
                                        </span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

function DeviceSplit() {
    const deviceOptions = useMemo(() => chartOptions(DEVICE_SPLIT_CHART), []);

    return (
        <section
            className="border border-brand/10 bg-white text-brand h-full"
            aria-labelledby="deviceSplitTitle"
        >
            <PanelHeader
                title="Devices"
                subtitle="Sessions and conversion by device"
                id="deviceSplitTitle"
            />

            <div className="p-6">
                <Chart
                    id="deviceSplitChart"
                    options={deviceOptions}
                    label="Pie chart of sessions by device"
                />

                <ul className="list-none p-0 grid mt-4 mb-0 gap-2">
                    {DEVICES.map((device) => (
                        <li
                            className="flex items-center gap-4 border border-brand/10 p-2"
                            key={device.name}
                        >
                            <span
                                className={
                                    'inline-flex bg- shrink-0 p-2' +
                                    device.color +
                                    '-subtle text-' +
                                    device.color +
                                    '-emphasis'
                                }
                            >
                                <Icon name={device.icon} size={16} />
                            </span>
                            <span className="grow">
                                <span className="block text-sm font-semibold">
                                    {device.name}
                                </span>
                                <span className="block text-sm text-brand-muted">
                                    Conversion {device.conversion}
                                </span>
                            </span>
                            <span className="font-semibold">{device.value}%</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default function AdminAnalytics() {
    useEffect(() => {
        document.title = 'Analytics | Northwind Admin';
    }, []);

    return (
        <>
            <a
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 absolute top-0 left-0 m-2 inline-flex items-center bg-brand px-4 py-2 text-xs font-medium text-white z-30"
                href="#dashboard-content"
            >
                Skip to content
            </a>

            <div className="flex min-h-screen overflow-x-clip" data-dashboard="">
                <Sidebar activeNav="analytics" />

                <div className="flex flex-col min-w-0 grow">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="grow w-full max-w-[1600px] mx-auto text-brand px-4 py-6 min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <AnalyticsToolbar />
                        <TrafficStats />

                        <div className="grid grid-cols-12 gap-6 mb-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <SessionsChart />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <TrafficSources />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-6 mb-6">
                            <div className="col-span-12 min-[1200px]:col-span-5">
                                <ConversionFunnel />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-7">
                                <OrdersHeatmap />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <TopCountries />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <DeviceSplit />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
