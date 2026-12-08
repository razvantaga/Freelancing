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
        variant: 'gradient',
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
                'inline-flex items-center justify-center rounded-full font-bold uppercase bg- shrink-0' +
                color +
                '-subtle text-' +
                color +
                '-emphasis'
            }
            aria-hidden="true"
        >
            {initials}
        </span>
    );
}

function PageHeading({ title, subtitle, crumbs = [], children }) {
    return (
        <div className="flex items-end justify-between mb-6 flex-wrap gap-4">
            <div>
                {crumbs.length > 0 && (
                    <nav aria-label="Breadcrumb">
                        <ol className="flex flex-wrap items-center gap-2 text-sm text-sm mb-1">
                            {crumbs.map((crumb) =>
                                crumb.url ? (
                                    <li
                                        className="text-slate-500"
                                        key={crumb.label}
                                    >
                                        <a
                                            href={crumb.url}
                                            className="text-slate-600 hover:text-slate-900 no-underline"
                                        >
                                            {crumb.label}
                                        </a>
                                    </li>
                                ) : (
                                    <li
                                        className="text-slate-900 font-medium"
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
                <h1 className="text-xl font-semibold mb-1">{title}</h1>
                {subtitle && (
                    <p className="text-slate-500 mb-0">{subtitle}</p>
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
        <div className="border-b border-slate-200 px-4 py-3 flex items-center justify-between flex-wrap gap-2 bg-transparent py-4">
            <div>
                <h2 className="text-sm font-semibold mb-0" id={id || undefined}>
                    {title}
                </h2>
                {subtitle && (
                    <p className="text-sm text-slate-500 mb-0">{subtitle}</p>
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
            className={'h-2 w-full overflow-hidden rounded-full bg-slate-200 ' + className}
            role="progressbar"
            aria-label={label}
            aria-valuenow={value}
            aria-valuemin="0"
            aria-valuemax="100"
        >
            <div
                className={'h-full rounded-full transition-all rounded-full ' + adminColorClasses(color, 'solid')}
                ref={barRef}
            />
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
                    className={
                        'inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-primary text-primary hover:bg-primary/10 focus-visible:ring-primary/30 font-semibold ' +
                        (item.key === active ? 'bg-primary text-white' : '')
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

function showChartError(element, id, message, error) {
    console.error('Chart #' + id + ': ' + message, error || '');

    element.classList.add(
        'flex',
        'items-center',
        'justify-center',
        'p-4',
        'border',
        'border-slate-200',
        'rounded-lg',
        'text-sm',
        'text-slate-500',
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

        if (typeof window === 'undefined' || !window.ApexCharts) {
            showChartError(element, id, 'ApexCharts is not loaded');
            return undefined;
        }

        let chart = null;

        try {
            chart = new window.ApexCharts(element, options);
            chart
                .render()
                .catch((error) =>
                    showChartError(
                        element,
                        id,
                        'chart could not be rendered',
                        error,
                    ),
                );
        } catch (error) {
            showChartError(element, id, 'chart could not be rendered', error);
        }

        return () => {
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

function StatCard({ card }) {
    const tone = card.tone || (card.trend === 'up' ? 'success' : 'danger');
    const isGradient = card.variant === 'gradient';
    const mutedText = isGradient
        ? 'text-white text-opacity-75'
        : 'text-body-secondary';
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
            series: [{ name: card.label, data: card.sparkline }],
        });
    }, [card, isGradient]);

    return (
        <article
            className={
                'rounded-2xl border border-slate-200 bg-white shadow-sm dash-card rounded-xl h-full shadow-sm ' +
                (isGradient
                    ? 'dash-stat-gradient border-0 text-white'
                    : 'border-0')
            }
        >
            <div className="p-4 flex flex-col">
                <div className="flex items-start justify-between mb-4 gap-4">
                    <div className="min-w-0">
                        <h2 className={'text-sm font-medium mb-1 ' + mutedText}>
                            {card.label}
                        </h2>
                        <p className="text-xl font-semibold font-bold mb-0">
                            {(card.prefix || '') +
                                card.display +
                                (card.suffix || '')}
                        </p>
                    </div>
                    <span
                        className={
                            'inline-flex rounded-lg shrink-0 p-2 ' +
                            (isGradient
                                ? 'bg-white/25 bg-white text-white'
                                : '' + adminColorClasses(card.color))
                        }
                    >
                        <Icon name={card.icon} size={22} />
                    </span>
                </div>

                <div className="flex items-end justify-between mt-auto gap-2">
                    <p className="text-sm mb-0">
                        <span
                            className={
                                'inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full inline-flex items-center gap-1 ' +
                                (isGradient
                                    ? 'bg-white/25 bg-white text-white'
                                    : '' + adminColorClasses(tone))
                            }
                        >
                            <Icon
                                name={
                                    card.trend === 'up'
                                        ? 'arrow-up-right'
                                        : 'arrow-down-right'
                                }
                                size={12}
                            />{' '}
                            {card.change}
                        </span>{' '}
                        <span className={mutedText}>
                            {card.caption || 'vs last month'}
                        </span>
                    </p>
                    {sparkOptions && (
                        <div className="dash-sparkline shrink-0">
                            <Chart
                                id={card.id + 'Spark'}
                                options={sparkOptions}
                                label={card.label + ' trend'}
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
            className="dashboard-sidebar fixed inset-y-0 left-0 z-40 h-screen min-[992px]:sticky min-[992px]:top-0 self-start shrink-0"
            tabIndex={-1}
            id="dashboardSidebar"
            aria-labelledby="dashboardSidebarLabel"
            data-bs-theme="dark"
        >
            <div className="dashboard-sidebar-inner flex flex-col h-full overflow-y-auto">
                <div className="flex items-center justify-between px-6 pt-6 pb-4">
                    <a
                        href="/admin/dashboard"
                        className="text-lg font-semibold no-underline inline-flex items-center m-0 gap-2 p-0 text-white"
                        id="dashboardSidebarLabel"
                    >
                        <span
                            className="dashboard-brand-mark inline-flex items-center justify-center rounded-lg"
                            aria-hidden="true"
                        >
                            N
                        </span>
                        <span>
                            Northwind
                            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full bg-warning bg-white/10 text-warning uppercase ms-2 align-middle">
                                Admin
                            </span>
                        </span>
                    </a>
                    <button
                        type="button"
                        className="inline-flex items-center justify-center rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 after:content-['×'] after:text-xl after:leading-none min-[992px]:hidden"
                        onClick={() => setAdminSidebarOpen(false)}
                        aria-label="Close menu"
                    />
                </div>

                <nav className="grow px-4 pb-4" aria-label="Dashboard">
                    {NAV_GROUPS.map((group, groupIndex) => (
                        <React.Fragment key={group.title}>
                            <p
                                className="text-sm font-semibold uppercase text-white/50 mx-4 mt-4 mb-2 text-white"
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
                                                    'flex items-center rounded-lg px-3 py-2 text-sm transition-colors flex items-center rounded-lg mb-1 gap-4 px-4 py-2 ' +
                                                    (isActive
                                                        ? 'bg-white/10 text-white'
                                                        : 'text-slate-100 text-white/75 hover:text-white')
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
                                                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full bg-accent text-white">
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
                    <div className="dashboard-sidebar-promo rounded-xl mb-4 p-4 text-white">
                        <p className="font-semibold mb-1">Monthly goal</p>
                        <p className="text-sm mb-2">
                            $48.2k of $60k revenue reached
                        </p>
                        <ProgressBar
                            value={80}
                            color="warning"
                            label="Monthly revenue goal"
                            className="bg-white/25 bg-white"
                        />
                    </div>

                    <div className="flex items-center gap-2 px-2">
                        <Avatar name={ADMIN_NAME} color="primary" />
                        <div className="min-w-0 grow">
                            <p className="text-sm font-semibold truncate mb-0 text-white">
                                {ADMIN_NAME}
                            </p>
                            <p className="text-sm text-white/50 truncate mb-0 text-white">
                                {ADMIN_ROLE}
                            </p>
                        </div>
                        <a
                            href="/admin/login"
                            className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5 text-xs text-slate-100 text-white/50 hover:text-white p-1"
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
        <header className="dashboard-topbar sticky top-0 border-b border-slate-200 min-[768px]:px-6 min-[1200px]:px-12 px-4 py-4">
            <div className="flex items-center min-[768px]:gap-4 gap-2">
                <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 rounded-full inline-flex items-center justify-center min-[992px]:hidden border-0 p-2"
                    onClick={() => setAdminSidebarOpen(true)}
                    aria-label="Open menu"
                >
                    <Icon name="menu" size={20} />
                </button>

                <form
                    className="hidden min-[768px]:block col-span-12 min-[768px]:col-span-6 col-span-12 min-[1200px]:col-span-4"
                    role="search"
                    action="/admin/orders"
                >
                    <label
                        htmlFor="dashboardSearch"
                        className="sr-only"
                    >
                        Search orders, products, customers
                    </label>
                    <div className="flex">
                        <span className="inline-flex items-center border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-500 text-slate-500 rounded-s-full bg-white">
                            <Icon name="search" size={16} />
                        </span>
                        <input
                            type="search"
                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 border-s-0 rounded-e-full"
                            id="dashboardSearch"
                            name="q"
                            placeholder="Search orders, products, customers..."
                        />
                    </div>
                </form>

                <div className="flex items-center min-[768px]:gap-2 ms-auto gap-1">
                    <span className="hidden min-[1200px]:inline-flex items-center text-sm text-slate-500 me-2 gap-2">
                        <Icon name="calendar" size={16} /> Mon, Nov 23, 2026
                    </span>

                    <div className="group relative">
                        <button
                            type="button"
                            className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/30 px-3 py-1.5 text-xs inline-flex items-center gap-1"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            <Icon name="plus" size={16} />{' '}
                            <span className="hidden min-[576px]:inline">Create</span>
                        </button>
                        <ul className="absolute right-0 top-full z-50 hidden min-w-48 rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-lg group-hover:block focus-within:block right-0 border-0 shadow-md">
                            <li>
                                <a
                                    className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2"
                                    href="/admin/product-edit"
                                >
                                    <Icon name="package" size={16} /> New
                                    product
                                </a>
                            </li>
                            <li>
                                <a
                                    className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2"
                                    href="/admin/categories"
                                >
                                    <Icon name="layers" size={16} /> New
                                    category
                                </a>
                            </li>
                            <li>
                                <a
                                    className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2"
                                    href="/admin/marketing"
                                >
                                    <Icon name="tag" size={16} /> New coupon
                                </a>
                            </li>
                            <li>
                                <a
                                    className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2"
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
                            className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 rounded-full inline-flex items-center justify-center relative border-0 p-2"
                            data-bs-toggle="dropdown"
                            data-bs-auto-close="outside"
                            aria-expanded="false"
                            aria-label="Notifications, 4 unread"
                        >
                            <Icon name="bell" size={20} />
                            <span
                                className="dashboard-dot absolute bg-accent border-slate-200 rounded-full right-0 top-0 me-2 mt-2 border border-slate-200 border-2 p-1"
                                aria-hidden="true"
                            />
                        </button>
                        <div className="absolute right-0 top-full z-50 hidden min-w-48 rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-lg group-hover:block focus-within:block right-0 dashboard-notifications border-0 p-0 shadow-md">
                            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2">
                                <p className="font-semibold mb-0">
                                    Notifications
                                </p>
                                <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full bg-accent/10 text-accent">
                                    4 new
                                </span>
                            </div>
                            <ul className="list-none p-0 mb-0">
                                {NOTIFICATIONS.map((item) => (
                                    <li key={item.title}>
                                        <a
                                            href="#"
                                            className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex gap-4 py-2 whitespace-normal"
                                        >
                                            <span
                                                className={
                                                    'inline-flex rounded-lg bg- shrink-0 p-2' +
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
                                                <span className="block text-sm text-slate-500">
                                                    {item.meta}
                                                </span>
                                                <span className="block text-sm text-slate-400">
                                                    {item.time}
                                                </span>
                                            </span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <a
                                href="#"
                                className="block text-sm font-semibold border-t border-slate-200 no-underline py-2 text-center"
                            >
                                View all notifications
                            </a>
                        </div>
                    </div>

                    <div className="group relative">
                        <button
                            type="button"
                            className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 rounded-full inline-flex items-center justify-center gap-2 border-0 p-2 px-1"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            aria-label="Account menu"
                        >
                            <Avatar name={ADMIN_NAME} color="primary" />
                            <span className="hidden min-[1200px]:inline text-sm font-semibold">
                                {ADMIN_NAME}
                            </span>
                            <span className="hidden min-[1200px]:inline">
                                <Icon name="chevron-down" size={16} />
                            </span>
                        </button>
                        <ul className="absolute right-0 top-full z-50 hidden min-w-48 rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-lg group-hover:block focus-within:block right-0 border-0 shadow-md">
                            <li>
                                <a
                                    className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2"
                                    href="/admin/settings"
                                >
                                    <Icon name="user" size={16} /> My profile
                                </a>
                            </li>
                            <li>
                                <a
                                    className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2"
                                    href="/admin/settings"
                                >
                                    <Icon name="settings" size={16} /> Settings
                                </a>
                            </li>
                            <li>
                                <a
                                    className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center gap-2"
                                    href="/"
                                >
                                    <Icon name="external-link" size={16} /> View
                                    storefront
                                </a>
                            </li>
                            <li>
                                <hr className="my-1 border-t border-slate-200" />
                            </li>
                            <li>
                                <a
                                    className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 flex items-center text-danger gap-2"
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
        <footer className="border-t border-slate-200 min-[1200px]:px-12 flex justify-between text-sm text-slate-500 flex-wrap gap-2 px-4 py-4">
            <p className="mb-0">
                © 2026 Northwind Admin. All rights reserved.
            </p>
            <ul className="flex list-none flex-wrap p-0 mb-0">
                <li className="inline-block mr-2">
                    <a
                        href="/"
                        className="text-slate-600 hover:text-slate-900 no-underline"
                    >
                        Storefront
                    </a>
                </li>{' '}
                <li className="inline-block mr-2">
                    <a
                        href="/terms"
                        className="text-slate-600 hover:text-slate-900 no-underline"
                    >
                        Terms
                    </a>
                </li>{' '}
                <li className="inline-block mr-2">
                    <a
                        href="/privacy-policy"
                        className="text-slate-600 hover:text-slate-900 no-underline"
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
            <select
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 w-auto"
                id="analyticsPeriod"
                name="period"
                defaultValue="30d"
            >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="12m">Last 12 months</option>
            </select>
            <a
                href="/admin/reports"
                className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-300 text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-300 inline-flex items-center gap-2"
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
            className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card rounded-xl h-full border-0 shadow-sm"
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

            <div className="p-4">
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
            className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card rounded-xl h-full border-0 shadow-sm"
            aria-labelledby="trafficSourcesTitle"
        >
            <PanelHeader
                title="Traffic sources"
                subtitle="Share of sessions by channel"
                id="trafficSourcesTitle"
            />

            <div className="p-4">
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
                                    'inline-flex rounded-md bg- shrink-0 p-1' +
                                    source.color +
                                    '-subtle text-' +
                                    source.color +
                                    '-emphasis'
                                }
                            >
                                <Icon name={source.icon} size={12} />
                            </span>
                            <span className="grow">{source.name}</span>
                            <span className="text-slate-500">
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
            className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card rounded-xl h-full border-0 shadow-sm"
            aria-labelledby="conversionFunnelTitle"
        >
            <PanelHeader
                title="Conversion funnel"
                subtitle="From visit to completed order"
                id="conversionFunnelTitle"
            />

            <div className="p-4">
                <Chart
                    id="conversionFunnelChart"
                    options={funnelOptions}
                    label="Funnel chart from visit to purchase"
                />

                <p className="text-sm text-slate-500 mt-2 mb-0">
                    Overall conversion:{' '}
                    <span className="font-semibold text-slate-900">5.0%</span> ·
                    Designer to cart:{' '}
                    <span className="font-semibold text-slate-900">47%</span>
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
            className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card rounded-xl h-full border-0 shadow-sm"
            aria-labelledby="ordersHeatmapTitle"
        >
            <PanelHeader
                title="Peak ordering hours"
                subtitle="Average orders by weekday and hour"
                id="ordersHeatmapTitle"
            />

            <div className="p-4">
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
            className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card rounded-xl h-full border-0 shadow-sm"
            aria-labelledby="topCountriesTitle"
        >
            <PanelHeader
                title="Top countries"
                subtitle="Where your customers order from"
                id="topCountriesTitle"
            />

            <div className="overflow-x-auto">
                <table className="dash-table mb-0 w-full text-left text-sm align-middle">
                    <caption className="sr-only">
                        Sessions, orders and revenue by country
                    </caption>
                    <thead className="bg-slate-50 uppercase text-sm whitespace-nowrap">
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
                            <tr key={country.code}>
                                <th scope="row" className="font-normal">
                                    <span className="inline-flex items-center gap-2">
                                        <span
                                            className={
                                                'inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 ' + adminColorClasses(country.color)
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
                                        <span className="text-sm text-right">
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
            className="rounded-2xl border border-slate-200 bg-white shadow-sm dash-card rounded-xl h-full border-0 shadow-sm"
            aria-labelledby="deviceSplitTitle"
        >
            <PanelHeader
                title="Devices"
                subtitle="Sessions and conversion by device"
                id="deviceSplitTitle"
            />

            <div className="p-4">
                <Chart
                    id="deviceSplitChart"
                    options={deviceOptions}
                    label="Pie chart of sessions by device"
                />

                <ul className="list-none p-0 grid mt-4 mb-0 gap-2">
                    {DEVICES.map((device) => (
                        <li
                            className="flex items-center rounded-lg gap-4 border border-slate-200 p-2"
                            key={device.name}
                        >
                            <span
                                className={
                                    'inline-flex rounded-lg bg- shrink-0 p-2' +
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
                                <span className="block text-sm text-slate-500">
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
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 absolute inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/30 px-3 py-1.5 text-xs left-0 top-0 z-30 m-2"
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
                        className="min-[768px]:px-6 min-[1200px]:px-12 grow px-4 py-6"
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
