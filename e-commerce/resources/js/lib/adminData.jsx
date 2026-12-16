export const ADMIN_NAME = 'Stefan Taga';
export const ADMIN_ROLE = 'Store manager';

export const PALETTE = {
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

export const MONTHS = [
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

export const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const NAV_GROUPS = [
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

export const NOTIFICATIONS = [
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

export const ANALYTICS_CRUMBS = [
    { label: 'Dashboard', url: '/admin/dashboard' },
    { label: 'Analytics' },
];

export const TRAFFIC_CARDS = [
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

export const SESSIONS_RANGES = [
    { key: '7d', label: '7D' },
    { key: '12m', label: '12M' },
];

export const SESSIONS_CHART = {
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

export const SOURCES = [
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

export const TRAFFIC_SOURCES_CHART = {
    type: 'radialBar',
    height: 260,
    colors: ['primary', 'accent', 'warning', 'success'],
    format: 'percent',
    series: [38, 27, 21, 14],
    labels: ['Organic search', 'Social media', 'Direct', 'Email'],
    total: { label: 'Sessions', value: '58.4k' },
};

export const CONVERSION_FUNNEL_CHART = {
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

export const HOURS = ['8h', '10h', '12h', '14h', '16h', '18h', '20h', '22h'];

export const ORDERS_HEATMAP_CHART = {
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

export const COUNTRIES = [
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

export const DEVICES = [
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

export const DEVICE_SPLIT_CHART = {
    type: 'pie',
    height: 220,
    colors: ['primary', 'accent', 'warning'],
    format: 'percent',
    legend: false,
    series: [64, 29, 7],
    labels: ['Mobile', 'Desktop', 'Tablet'],
};

export const STATUS_COLORS = {
    Active: 'success',
    Delivered: 'success',
    Paid: 'success',
    Approved: 'success',
    Published: 'success',
    'In stock': 'success',
    Completed: 'success',
    Running: 'success',
    Shipped: 'info',
    Scheduled: 'info',
    'In production': 'info',
    Processing: 'warning',
    'Low stock': 'warning',
    'In review': 'warning',
    Pending: 'warning',
    Paused: 'warning',
    Cancelled: 'danger',
    'Out of stock': 'danger',
    'Needs changes': 'danger',
    Failed: 'danger',
    Expired: 'danger',
    Refunded: 'accent',
    VIP: 'primary',
    Returning: 'info',
    New: 'accent',
    Draft: 'secondary',
    Invited: 'secondary',
};

export const CATEGORY_LIST = [
    {
        name: 'Apparel',
        products: 84,
        revenue: '$20.3k',
        growth: '+14%',
        color: 'primary',
        icon: 'tag',
        status: 'Published',
        trend: [12, 15, 14, 18, 21, 20, 24],
    },
    {
        name: 'Home',
        products: 52,
        revenue: '$11.6k',
        growth: '+9%',
        color: 'accent',
        icon: 'home',
        status: 'Published',
        trend: [8, 9, 11, 10, 12, 13, 14],
    },
    {
        name: 'Accessories',
        products: 47,
        revenue: '$8.2k',
        growth: '+6%',
        color: 'warning',
        icon: 'bag',
        status: 'Published',
        trend: [6, 7, 7, 8, 8, 9, 10],
    },
    {
        name: 'Tech',
        products: 31,
        revenue: '$5.3k',
        growth: '+21%',
        color: 'success',
        icon: 'smartphone',
        status: 'Published',
        trend: [3, 4, 5, 5, 6, 7, 8],
    },
    {
        name: 'Stationery',
        products: 22,
        revenue: '$2.9k',
        growth: '+3%',
        color: 'info',
        icon: 'file-text',
        status: 'Published',
        trend: [3, 3, 4, 3, 4, 4, 4],
    },
    {
        name: 'Holiday gifts',
        products: 12,
        revenue: '$0',
        growth: 'New',
        color: 'danger',
        icon: 'award',
        status: 'Draft',
        trend: [0, 0, 0, 0, 0, 1, 2],
    },
];

export const KPIS = [
    {
        label: 'Total spent',
        value: 1284.5,
        display: '1,284.50',
        prefix: '$',
        decimals: 2,
        icon: 'dollar',
        color: 'primary',
    },
    {
        label: 'Orders',
        value: 18,
        display: '18',
        icon: 'cart',
        color: 'accent',
    },
    {
        label: 'Avg. order value',
        value: 71.36,
        display: '71.36',
        prefix: '$',
        decimals: 2,
        icon: 'bar-chart',
        color: 'success',
    },
    {
        label: 'Designs created',
        value: 24,
        display: '24',
        icon: 'palette',
        color: 'warning',
    },
];

export const CUSTOMER_ORDERS = [
    {
        id: 'NW-10482',
        date: 'Nov 23, 2026',
        items: 3,
        total: '86.70',
        status: 'Processing',
    },
    {
        id: 'NW-10311',
        date: 'Oct 30, 2026',
        items: 2,
        total: '156.00',
        status: 'Delivered',
    },
    {
        id: 'NW-10194',
        date: 'Sep 14, 2026',
        items: 1,
        total: '88.00',
        status: 'Delivered',
    },
    {
        id: 'NW-10022',
        date: 'Aug 02, 2026',
        items: 1,
        total: '39.00',
        status: 'Delivered',
    },
    {
        id: 'NW-09871',
        date: 'Jul 11, 2026',
        items: 4,
        total: '124.00',
        status: 'Refunded',
    },
];

export const FAVOURITES = [
    { name: 'Custom Name T-Shirt', orders: 7, share: 100, color: 'primary' },
    { name: 'Photo Mug 330ml', orders: 5, share: 71, color: 'accent' },
    { name: 'Photo Poster A3', orders: 3, share: 43, color: 'warning' },
    { name: 'Embroidered Cap', orders: 2, share: 29, color: 'success' },
];

export const CUSTOMERS = [
    {
        name: 'Maria Ionescu',
        email: 'maria.ionescu@example.com',
        location: 'Bucharest, RO',
        orders: 18,
        spent: '1,284.50',
        joined: 'Mar 2024',
        segment: 'VIP',
        color: 'primary',
    },
    {
        name: 'Radu Stan',
        email: 'radu.stan@example.com',
        location: 'Cluj-Napoca, RO',
        orders: 11,
        spent: '842.10',
        joined: 'Jan 2025',
        segment: 'Returning',
        color: 'success',
    },
    {
        name: 'Elena Dumitru',
        email: 'elena.dumitru@example.com',
        location: 'Iasi, RO',
        orders: 7,
        spent: '516.30',
        joined: 'Jun 2025',
        segment: 'Returning',
        color: 'info',
    },
    {
        name: 'Ana Constantin',
        email: 'ana.constantin@example.com',
        location: 'Timisoara, RO',
        orders: 14,
        spent: '1,032.00',
        joined: 'Sep 2024',
        segment: 'VIP',
        color: 'accent',
    },
    {
        name: 'Alex Popescu',
        email: 'alex.popescu@example.com',
        location: 'Brasov, RO',
        orders: 1,
        spent: '44.90',
        joined: 'Nov 2026',
        segment: 'New',
        color: 'warning',
    },
    {
        name: 'Mihai Georgescu',
        email: 'mihai.georgescu@example.com',
        location: 'Constanta, RO',
        orders: 4,
        spent: '231.70',
        joined: 'Feb 2026',
        segment: 'Returning',
        color: 'danger',
    },
    {
        name: 'Ioana Marin',
        email: 'ioana.marin@example.com',
        location: 'Sibiu, RO',
        orders: 2,
        spent: '62.40',
        joined: 'Oct 2026',
        segment: 'New',
        color: 'secondary',
    },
    {
        name: 'Victor Lungu',
        email: 'victor.lungu@example.com',
        location: 'Oradea, RO',
        orders: 1,
        spent: '19.90',
        joined: 'Nov 2026',
        segment: 'New',
        color: 'primary',
    },
];

export const STAT_CARDS = [
    {
        id: 'customersTotal',
        label: 'Total customers',
        value: 12480,
        display: '12,480',
        icon: 'users',
        color: 'primary',
        trend: 'up',
        change: '6.2%',
        sparkline: [10900, 11100, 11400, 11600, 11900, 12100, 12300, 12480],
    },
    {
        id: 'customersReturning',
        label: 'Returning rate',
        value: 41.8,
        display: '41.8',
        decimals: 1,
        suffix: '%',
        icon: 'refresh',
        color: 'success',
        trend: 'up',
        change: '2.4%',
        sparkline: [36, 37, 38, 38, 39, 40, 41, 41.8],
        format: 'percent',
    },
    {
        id: 'customersLtv',
        label: 'Lifetime value',
        value: 126.4,
        display: '126.40',
        decimals: 2,
        prefix: '$',
        icon: 'award',
        color: 'warning',
        trend: 'up',
        change: '$8.10',
        sparkline: [108, 111, 114, 116, 119, 121, 124, 126.4],
        format: 'currency',
    },
    {
        id: 'customersChurn',
        label: 'Churn risk',
        value: 312,
        display: '312',
        icon: 'alert-triangle',
        color: 'accent',
        trend: 'down',
        tone: 'success',
        change: '4.5%',
        caption: 'customers inactive 90d+',
        sparkline: [356, 349, 341, 337, 330, 325, 318, 312],
    },
];

export const SEGMENTS = [
    { name: 'VIP', value: 8, description: '10+ orders', color: 'primary' },
    { name: 'Returning', value: 34, description: '2–9 orders', color: 'info' },
    { name: 'New', value: 46, description: '1 order', color: 'accent' },
    {
        name: 'Inactive',
        value: 12,
        description: 'No order in 90 days',
        color: 'secondary',
    },
];

export const TREND_TEXT = {
    success: 'text-success',
    danger: 'text-danger',
    warning: 'text-warning',
    info: 'text-info',
};

export const PRODUCTS = [
    {
        name: 'Custom Name T-Shirt',
        sku: 'NW-TS-101',
        category: 'Apparel',
        price: '24.90',
        stock: 342,
        sold: 1284,
        revenue: '31,971',
        status: 'Active',
        personalization: 'Text + Image',
        color: 'primary',
    },
    {
        name: 'Photo Mug 330ml',
        sku: 'NW-MG-204',
        category: 'Home',
        price: '14.90',
        stock: 18,
        sold: 986,
        revenue: '14,691',
        status: 'Low stock',
        personalization: 'Image',
        color: 'accent',
    },
    {
        name: 'Engraved Phone Case',
        sku: 'NW-PC-310',
        category: 'Tech',
        price: '19.90',
        stock: 156,
        sold: 742,
        revenue: '14,766',
        status: 'Active',
        personalization: 'Text',
        color: 'info',
    },
    {
        name: 'Personalized Tote Bag',
        sku: 'NW-TB-118',
        category: 'Accessories',
        price: '17.50',
        stock: 0,
        sold: 611,
        revenue: '10,693',
        status: 'Out of stock',
        personalization: 'Text + Image',
        color: 'success',
    },
    {
        name: 'Custom Hoodie',
        sku: 'NW-HD-122',
        category: 'Apparel',
        price: '44.90',
        stock: 97,
        sold: 534,
        revenue: '23,977',
        status: 'Active',
        personalization: 'Text + Image',
        color: 'warning',
    },
    {
        name: 'Photo Poster A3',
        sku: 'NW-PS-407',
        category: 'Home',
        price: '22.00',
        stock: 260,
        sold: 488,
        revenue: '10,736',
        status: 'Active',
        personalization: 'Image',
        color: 'danger',
    },
    {
        name: 'Embroidered Cap',
        sku: 'NW-CP-133',
        category: 'Accessories',
        price: '21.90',
        stock: 9,
        sold: 362,
        revenue: '7,928',
        status: 'Low stock',
        personalization: 'Text',
        color: 'secondary',
    },
    {
        name: 'Monogram Notebook',
        sku: 'NW-NB-512',
        category: 'Stationery',
        price: '12.90',
        stock: 410,
        sold: 295,
        revenue: '3,806',
        status: 'Draft',
        personalization: 'Text',
        color: 'dark',
    },
];

export const ORDERS = [
    {
        id: 'NW-10482',
        customer: 'Maria Ionescu',
        email: 'maria.ionescu@example.com',
        date: 'Nov 23, 2026',
        items: 3,
        total: '86.70',
        payment: 'Card',
        status: 'Processing',
        personalization: 'Text + Image',
        color: 'primary',
    },
    {
        id: 'NW-10481',
        customer: 'Alex Popescu',
        email: 'alex.popescu@example.com',
        date: 'Nov 23, 2026',
        items: 1,
        total: '44.90',
        payment: 'PayPal',
        status: 'Pending',
        personalization: 'Text',
        color: 'accent',
    },
    {
        id: 'NW-10480',
        customer: 'Elena Dumitru',
        email: 'elena.dumitru@example.com',
        date: 'Nov 22, 2026',
        items: 2,
        total: '39.80',
        payment: 'Card',
        status: 'Shipped',
        personalization: 'Image',
        color: 'info',
    },
    {
        id: 'NW-10479',
        customer: 'Radu Stan',
        email: 'radu.stan@example.com',
        date: 'Nov 22, 2026',
        items: 5,
        total: '132.40',
        payment: 'Apple Pay',
        status: 'Delivered',
        personalization: 'Text + Image',
        color: 'success',
    },
    {
        id: 'NW-10478',
        customer: 'Ioana Marin',
        email: 'ioana.marin@example.com',
        date: 'Nov 21, 2026',
        items: 1,
        total: '24.90',
        payment: 'Card',
        status: 'Cancelled',
        personalization: 'Text',
        color: 'warning',
    },
    {
        id: 'NW-10477',
        customer: 'Mihai Georgescu',
        email: 'mihai.georgescu@example.com',
        date: 'Nov 21, 2026',
        items: 2,
        total: '66.80',
        payment: 'Cash on delivery',
        status: 'Delivered',
        personalization: 'Image',
        color: 'danger',
    },
    {
        id: 'NW-10476',
        customer: 'Ana Constantin',
        email: 'ana.constantin@example.com',
        date: 'Nov 20, 2026',
        items: 4,
        total: '98.60',
        payment: 'Card',
        status: 'Refunded',
        personalization: 'Text + Image',
        color: 'secondary',
    },
    {
        id: 'NW-10475',
        customer: 'Victor Lungu',
        email: 'victor.lungu@example.com',
        date: 'Nov 20, 2026',
        items: 1,
        total: '19.90',
        payment: 'PayPal',
        status: 'Shipped',
        personalization: 'Text',
        color: 'primary',
    },
    {
        id: 'NW-10482',
        customer: 'Maria Ionescu',
        email: 'maria.ionescu@example.com',
        date: 'Nov 23, 2026',
        items: 3,
        total: '86.70',
        payment: 'Card',
        status: 'Processing',
        personalization: 'Text + Image',
        color: 'primary',
    },
    {
        id: 'NW-10481',
        customer: 'Alex Popescu',
        email: 'alex.popescu@example.com',
        date: 'Nov 23, 2026',
        items: 1,
        total: '44.90',
        payment: 'PayPal',
        status: 'Pending',
        personalization: 'Text',
        color: 'accent',
    },
    {
        id: 'NW-10480',
        customer: 'Elena Dumitru',
        email: 'elena.dumitru@example.com',
        date: 'Nov 22, 2026',
        items: 2,
        total: '39.80',
        payment: 'Card',
        status: 'Shipped',
        personalization: 'Image',
        color: 'info',
    },
    {
        id: 'NW-10479',
        customer: 'Radu Stan',
        email: 'radu.stan@example.com',
        date: 'Nov 22, 2026',
        items: 5,
        total: '132.40',
        payment: 'Apple Pay',
        status: 'Delivered',
        personalization: 'Text + Image',
        color: 'success',
    },
    {
        id: 'NW-10478',
        customer: 'Ioana Marin',
        email: 'ioana.marin@example.com',
        date: 'Nov 21, 2026',
        items: 1,
        total: '24.90',
        payment: 'Card',
        status: 'Cancelled',
        personalization: 'Text',
        color: 'warning',
    },
    {
        id: 'NW-10477',
        customer: 'Mihai Georgescu',
        email: 'mihai.georgescu@example.com',
        date: 'Nov 21, 2026',
        items: 2,
        total: '66.80',
        payment: 'Cash on delivery',
        status: 'Delivered',
        personalization: 'Image',
        color: 'danger',
    },
    {
        id: 'NW-10476',
        customer: 'Ana Constantin',
        email: 'ana.constantin@example.com',
        date: 'Nov 20, 2026',
        items: 4,
        total: '98.60',
        payment: 'Card',
        status: 'Refunded',
        personalization: 'Text + Image',
        color: 'secondary',
    },
    {
        id: 'NW-10475',
        customer: 'Victor Lungu',
        email: 'victor.lungu@example.com',
        date: 'Nov 20, 2026',
        items: 1,
        total: '19.90',
        payment: 'PayPal',
        status: 'Shipped',
        personalization: 'Text',
        color: 'primary',
    },
    {
        id: 'NW-10482',
        customer: 'Maria Ionescu',
        email: 'maria.ionescu@example.com',
        date: 'Nov 23, 2026',
        items: 3,
        total: '86.70',
        payment: 'Card',
        status: 'Processing',
        personalization: 'Text + Image',
        color: 'primary',
    },
    {
        id: 'NW-10481',
        customer: 'Alex Popescu',
        email: 'alex.popescu@example.com',
        date: 'Nov 23, 2026',
        items: 1,
        total: '44.90',
        payment: 'PayPal',
        status: 'Pending',
        personalization: 'Text',
        color: 'accent',
    },
    {
        id: 'NW-10480',
        customer: 'Elena Dumitru',
        email: 'elena.dumitru@example.com',
        date: 'Nov 22, 2026',
        items: 2,
        total: '39.80',
        payment: 'Card',
        status: 'Shipped',
        personalization: 'Image',
        color: 'info',
    },
    {
        id: 'NW-10479',
        customer: 'Radu Stan',
        email: 'radu.stan@example.com',
        date: 'Nov 22, 2026',
        items: 5,
        total: '132.40',
        payment: 'Apple Pay',
        status: 'Delivered',
        personalization: 'Text + Image',
        color: 'success',
    },
    {
        id: 'NW-10478',
        customer: 'Ioana Marin',
        email: 'ioana.marin@example.com',
        date: 'Nov 21, 2026',
        items: 1,
        total: '24.90',
        payment: 'Card',
        status: 'Cancelled',
        personalization: 'Text',
        color: 'warning',
    },
    {
        id: 'NW-10477',
        customer: 'Mihai Georgescu',
        email: 'mihai.georgescu@example.com',
        date: 'Nov 21, 2026',
        items: 2,
        total: '66.80',
        payment: 'Cash on delivery',
        status: 'Delivered',
        personalization: 'Image',
        color: 'danger',
    },
    {
        id: 'NW-10476',
        customer: 'Ana Constantin',
        email: 'ana.constantin@example.com',
        date: 'Nov 20, 2026',
        items: 4,
        total: '98.60',
        payment: 'Card',
        status: 'Refunded',
        personalization: 'Text + Image',
        color: 'secondary',
    },
    {
        id: 'NW-10475',
        customer: 'Victor Lungu',
        email: 'victor.lungu@example.com',
        date: 'Nov 20, 2026',
        items: 1,
        total: '19.90',
        payment: 'PayPal',
        status: 'Shipped',
        personalization: 'Text',
        color: 'primary',
    },
    {
        id: 'NW-10482',
        customer: 'Maria Ionescu',
        email: 'maria.ionescu@example.com',
        date: 'Nov 23, 2026',
        items: 3,
        total: '86.70',
        payment: 'Card',
        status: 'Processing',
        personalization: 'Text + Image',
        color: 'primary',
    },
    {
        id: 'NW-10481',
        customer: 'Alex Popescu',
        email: 'alex.popescu@example.com',
        date: 'Nov 23, 2026',
        items: 1,
        total: '44.90',
        payment: 'PayPal',
        status: 'Pending',
        personalization: 'Text',
        color: 'accent',
    },
    {
        id: 'NW-10480',
        customer: 'Elena Dumitru',
        email: 'elena.dumitru@example.com',
        date: 'Nov 22, 2026',
        items: 2,
        total: '39.80',
        payment: 'Card',
        status: 'Shipped',
        personalization: 'Image',
        color: 'info',
    },
    {
        id: 'NW-10479',
        customer: 'Radu Stan',
        email: 'radu.stan@example.com',
        date: 'Nov 22, 2026',
        items: 5,
        total: '132.40',
        payment: 'Apple Pay',
        status: 'Delivered',
        personalization: 'Text + Image',
        color: 'success',
    },
    {
        id: 'NW-10478',
        customer: 'Ioana Marin',
        email: 'ioana.marin@example.com',
        date: 'Nov 21, 2026',
        items: 1,
        total: '24.90',
        payment: 'Card',
        status: 'Cancelled',
        personalization: 'Text',
        color: 'warning',
    },
    {
        id: 'NW-10477',
        customer: 'Mihai Georgescu',
        email: 'mihai.georgescu@example.com',
        date: 'Nov 21, 2026',
        items: 2,
        total: '66.80',
        payment: 'Cash on delivery',
        status: 'Delivered',
        personalization: 'Image',
        color: 'danger',
    },

];

export const KPI_CARDS = [
    {
        id: 'kpiRevenue',
        label: 'Total revenue',
        value: 48250,
        display: '48,250',
        prefix: '$',
        icon: 'dollar',
        color: 'primary',
        trend: 'up',
        change: '12.4%',
        format: 'currency',
        sparkline: [31200, 34100, 29400, 38200, 41800, 39500, 45300, 48250],
    },
    {
        id: 'kpiOrders',
        label: 'Orders',
        value: 1846,
        display: '1,846',
        icon: 'cart',
        color: 'accent',
        trend: 'up',
        change: '8.1%',
        sparkline: [120, 132, 128, 141, 150, 147, 162, 171],
    },
    {
        id: 'kpiCustomers',
        label: 'New customers',
        value: 412,
        display: '412',
        icon: 'user-plus',
        color: 'success',
        trend: 'up',
        change: '5.6%',
        sparkline: [32, 28, 35, 41, 38, 44, 47, 52],
    },
    {
        id: 'kpiConversion',
        label: 'Conversion rate',
        value: 3.42,
        display: '3.42',
        decimals: 2,
        suffix: '%',
        icon: 'target',
        color: 'warning',
        trend: 'down',
        change: '0.3%',
        format: 'percent',
        sparkline: [3.9, 3.8, 3.7, 3.6, 3.7, 3.5, 3.4, 3.42],
    },
];

export const DAILY_TARGET_CHART = {
    type: 'radialBar',
    height: 220,
    colors: ['warning'],
    format: 'percent',
    series: [72],
    labels: ['Daily target'],
    theme: 'dark',
};

export const REVENUE_RANGES = [
    { key: '7d', label: '7D' },
    { key: '30d', label: '30D' },
    { key: '12m', label: '12M' },
];

export const REVENUE_CHART = {
    type: 'area',
    height: 320,
    colors: ['primary', 'accent'],
    format: 'currency',
    dashed: [0, 6],
    series: [
        {
            name: 'This period',
            data: [
                28400, 31200, 26800, 34500, 38100, 36900, 41200, 39800, 44600,
                47300, 51900, 48200,
            ],
        },
        {
            name: 'Previous period',
            data: [
                22100, 24800, 21900, 27600, 30200, 31500, 33800, 32100, 36400,
                38900, 41200, 40100,
            ],
        },
    ],
    categories: MONTHS,
    ranges: {
        '7d': {
            categories: WEEK_DAYS,
            series: [
                {
                    name: 'This period',
                    data: [1840, 2210, 1960, 2480, 2930, 3420, 2140],
                },
                {
                    name: 'Previous period',
                    data: [1520, 1790, 1880, 2050, 2410, 2860, 1990],
                },
            ],
        },
        '30d': {
            categories: [
                'Oct 25',
                'Oct 28',
                'Oct 31',
                'Nov 3',
                'Nov 6',
                'Nov 9',
                'Nov 12',
                'Nov 15',
                'Nov 18',
                'Nov 21',
            ],
            series: [
                {
                    name: 'This period',
                    data: [
                        4200, 4650, 5900, 4380, 4910, 5240, 4760, 5620, 6080,
                        5470,
                    ],
                },
                {
                    name: 'Previous period',
                    data: [
                        3800, 3960, 4410, 3720, 4150, 4300, 4020, 4690, 4870,
                        4510,
                    ],
                },
            ],
        },
        '12m': {
            categories: MONTHS,
            series: [
                {
                    name: 'This period',
                    data: [
                        28400, 31200, 26800, 34500, 38100, 36900, 41200, 39800,
                        44600, 47300, 51900, 48200,
                    ],
                },
                {
                    name: 'Previous period',
                    data: [
                        22100, 24800, 21900, 27600, 30200, 31500, 33800, 32100,
                        36400, 38900, 41200, 40100,
                    ],
                },
            ],
        },
    },
};

export const CATEGORY_SHARE = [
    { name: 'Apparel', value: 42, amount: '$20.3k', color: 'primary' },
    { name: 'Home', value: 24, amount: '$11.6k', color: 'accent' },
    { name: 'Accessories', value: 17, amount: '$8.2k', color: 'warning' },
    { name: 'Tech', value: 11, amount: '$5.3k', color: 'success' },
    { name: 'Stationery', value: 6, amount: '$2.9k', color: 'info' },
];

export const SALES_CATEGORY_CHART = {
    type: 'donut',
    height: 260,
    colors: ['primary', 'accent', 'warning', 'success', 'info'],
    format: 'percent',
    legend: false,
    series: [42, 24, 17, 11, 6],
    labels: ['Apparel', 'Home', 'Accessories', 'Tech', 'Stationery'],
    total: { label: 'Revenue', value: '$48.2k' },
};

export const TOP_SHARE = [100, 77, 58, 48, 42];

export const PERSONALIZATION_MIX_CHART = {
    type: 'bar',
    height: 300,
    stacked: true,
    colors: ['primary', 'accent', 'warning'],
    format: 'number',
    series: [
        { name: 'Text only', data: [18, 22, 21, 26, 29, 27, 21] },
        { name: 'Image only', data: [14, 16, 15, 19, 22, 20, 15] },
        { name: 'Text + image', data: [10, 12, 13, 15, 18, 16, 13] },
    ],
    categories: WEEK_DAYS,
};

export const ACTIVITY = [
    {
        icon: 'cart',
        color: 'primary',
        text: (
            <>
                <strong>Maria Ionescu</strong> placed order #NW-10482
            </>
        ),
        time: '2 min ago',
    },
    {
        icon: 'palette',
        color: 'accent',
        text: (
            <>
                New design uploaded for <strong>Custom Hoodie</strong>
            </>
        ),
        time: '18 min ago',
    },
    {
        icon: 'check-circle',
        color: 'success',
        text: (
            <>
                Design for #NW-10479 was <strong>approved</strong>
            </>
        ),
        time: '45 min ago',
    },
    {
        icon: 'alert-triangle',
        color: 'warning',
        text: (
            <>
                <strong>Photo Mug 330ml</strong> is running low (18 left)
            </>
        ),
        time: '1 h ago',
    },
    {
        icon: 'truck',
        color: 'info',
        text: (
            <>
                Order #NW-10480 was <strong>shipped</strong>
            </>
        ),
        time: '2 h ago',
    },
    {
        icon: 'refresh',
        color: 'danger',
        text: 'Refund issued for order #NW-10476',
        time: '5 h ago',
    },
];

export const ALERTS = [
    {
        name: 'Personalized Tote Bag',
        sku: 'NW-TB-118',
        stock: 0,
        min: 40,
        level: 0,
        color: 'danger',
    },
    {
        name: 'Embroidered Cap',
        sku: 'NW-CP-133',
        stock: 9,
        min: 30,
        level: 30,
        color: 'danger',
    },
    {
        name: 'Photo Mug 330ml',
        sku: 'NW-MG-204',
        stock: 18,
        min: 40,
        level: 45,
        color: 'warning',
    },
    {
        name: 'Sublimation ink (cyan)',
        sku: 'MAT-INK-C',
        stock: 3,
        min: 6,
        level: 50,
        color: 'warning',
    },
];

export const WAREHOUSES = [
    'Bucharest',
    'Bucharest',
    'Cluj',
    'Bucharest',
    'Cluj',
    'Bucharest',
    'Cluj',
    'Bucharest',
];

export const RESERVED = [24, 6, 11, 0, 8, 14, 2, 0];

export const SHOWCASE_FEATURES = [
    { icon: 'palette', label: 'Design approval queue' },
    { icon: 'bar-chart', label: 'Live sales analytics' },
    { icon: 'archive', label: 'Inventory and restock alerts' },
];

export const CAMPAIGN_CARDS = [
    {
        id: 'campaignRevenue',
        label: 'Campaign revenue',
        value: 14820,
        display: '14,820',
        prefix: '$',
        icon: 'dollar',
        color: 'primary',
        trend: 'up',
        change: '18.3%',
        format: 'currency',
        sparkline: [9200, 10100, 10800, 11600, 12300, 13100, 13900, 14820],
    },
    {
        id: 'campaignRoas',
        label: 'ROAS',
        value: 4.6,
        display: '4.6',
        decimals: 1,
        suffix: 'x',
        icon: 'trending-up',
        color: 'success',
        trend: 'up',
        change: '0.7x',
        sparkline: [3.4, 3.6, 3.8, 3.9, 4.1, 4.3, 4.4, 4.6],
    },
    {
        id: 'campaignRedemptions',
        label: 'Coupon redemptions',
        value: 638,
        display: '638',
        icon: 'tag',
        color: 'accent',
        trend: 'up',
        change: '9.2%',
        sparkline: [480, 502, 531, 548, 572, 596, 615, 638],
    },
    {
        id: 'campaignOpenRate',
        label: 'Email open rate',
        value: 42.7,
        display: '42.7',
        decimals: 1,
        suffix: '%',
        icon: 'mail',
        color: 'info',
        trend: 'down',
        change: '1.2%',
        format: 'percent',
        sparkline: [44.8, 44.1, 43.9, 43.5, 43.2, 43.0, 42.9, 42.7],
    },
];

export const CAMPAIGN_METRICS = [
    { key: 'revenue', label: 'Revenue' },
    { key: 'orders', label: 'Orders' },
];

export const CAMPAIGN_PERFORMANCE_CHART = {
    type: 'bar',
    height: 320,
    horizontal: true,
    distributed: true,
    legend: false,
    colors: ['primary', 'accent', 'warning', 'success', 'info'],
    format: 'currency',
    series: [{ name: 'Revenue', data: [5240, 3910, 2780, 1640, 1250] }],
    categories: [
        'Black Friday Personalised',
        'Holiday Gift Guide',
        'Team Merch Week',
        'Back to School',
        'Instagram Giveaway',
    ],
    ranges: {
        revenue: {
            format: 'currency',
            categories: [
                'Black Friday Personalised',
                'Holiday Gift Guide',
                'Team Merch Week',
                'Back to School',
                'Instagram Giveaway',
            ],
            series: [{ name: 'Revenue', data: [5240, 3910, 2780, 1640, 1250] }],
        },
        orders: {
            format: 'number',
            categories: [
                'Black Friday Personalised',
                'Holiday Gift Guide',
                'Team Merch Week',
                'Back to School',
                'Instagram Giveaway',
            ],
            series: [{ name: 'Orders', data: [168, 131, 74, 59, 46] }],
        },
    },
};

export const CHANNEL_ROI_CHART = {
    type: 'radar',
    height: 320,
    colors: ['primary', 'accent'],
    format: 'number',
    series: [
        { name: 'Reach', data: [82, 64, 71, 48, 39] },
        { name: 'Conversion', data: [46, 58, 39, 74, 61] },
    ],
    categories: ['Instagram', 'TikTok', 'Google Ads', 'Email', 'Affiliates'],
};

export const COUPONS = [
    {
        code: 'WELCOME10',
        discount: '10% off',
        used: 412,
        limit: 1000,
        expires: 'Dec 31, 2026',
        status: 'Active',
        color: 'primary',
    },
    {
        code: 'BLACKFRIDAY30',
        discount: '30% off',
        used: 186,
        limit: 250,
        expires: 'Nov 30, 2026',
        status: 'Active',
        color: 'accent',
    },
    {
        code: 'FREESHIP',
        discount: 'Free shipping',
        used: 74,
        limit: 500,
        expires: 'Jan 15, 2027',
        status: 'Scheduled',
        color: 'info',
    },
    {
        code: 'TEAM15',
        discount: '15% off 10+ items',
        used: 38,
        limit: 100,
        expires: 'Dec 15, 2026',
        status: 'Paused',
        color: 'warning',
    },
    {
        code: 'SUMMER20',
        discount: '20% off',
        used: 300,
        limit: 300,
        expires: 'Aug 31, 2026',
        status: 'Expired',
        color: 'secondary',
    },
];

export const COPY_FEEDBACK_DURATION = 1500;

export const ORDER_ITEMS = [
    {
        name: 'Custom Name T-Shirt',
        variant: 'Navy / M',
        sku: 'NW-TS-101',
        qty: 1,
        price: '24.90',
        total: '24.90',
        personalization: 'Text + Image',
    },
    {
        name: 'Photo Mug 330ml',
        variant: 'White',
        sku: 'NW-MG-204',
        qty: 2,
        price: '14.90',
        total: '29.80',
        personalization: 'Image',
    },
    {
        name: 'Embroidered Cap',
        variant: 'Black',
        sku: 'NW-CP-133',
        qty: 1,
        price: '21.90',
        total: '21.90',
        personalization: 'Text',
    },
];

export const DESIGNS = [
    {
        product: 'Custom Name T-Shirt',
        status: 'In review',
        text: 'Team Maria 2026',
        font: 'Bricolage Grotesque',
        image: 'team-logo.png (1.2 MB)',
        position: 'x 50%, y 38%',
    },
    {
        product: 'Photo Mug 330ml',
        status: 'Approved',
        text: '',
        font: '',
        image: 'family-photo.jpg (3.4 MB)',
        position: 'x 50%, y 50%',
    },
    {
        product: 'Embroidered Cap',
        status: 'Needs changes',
        text: 'MARIA',
        font: 'Inter',
        image: '',
        position: 'x 50%, y 46%',
    },
];

export const TIMELINE_EVENTS = [
    {
        icon: 'printer',
        color: 'primary',
        title: 'Sent to production',
        text: 'Mug design approved and queued for printing.',
        time: 'Nov 23, 10:02',
    },
    {
        icon: 'palette',
        color: 'accent',
        title: 'Changes requested',
        text: 'Cap text is too long for embroidery; customer notified by email.',
        time: 'Nov 23, 09:48',
    },
    {
        icon: 'credit-card',
        color: 'success',
        title: 'Payment captured',
        text: '$86.70 paid by Visa ending 4242.',
        time: 'Nov 23, 09:14',
    },
    {
        icon: 'cart',
        color: 'info',
        title: 'Order placed',
        text: 'Placed by Maria Ionescu on the online store.',
        time: 'Nov 23, 09:14',
    },
];

export const ORDER_TABLE = [
    {
        id: 'NW-10482',
        customer: 'Maria Ionescu',
        email: 'maria.ionescu@example.com',
        date: 'Nov 23, 2026',
        items: 3,
        total: '86.70',
        payment: 'Card',
        status: 'Processing',
        personalization: 'Text + Image',
        color: 'primary',
    },
    {
        id: 'NW-10481',
        customer: 'Alex Popescu',
        email: 'alex.popescu@example.com',
        date: 'Nov 23, 2026',
        items: 1,
        total: '44.90',
        payment: 'PayPal',
        status: 'Pending',
        personalization: 'Text',
        color: 'accent',
    },
    {
        id: 'NW-10480',
        customer: 'Elena Dumitru',
        email: 'elena.dumitru@example.com',
        date: 'Nov 22, 2026',
        items: 2,
        total: '39.80',
        payment: 'Card',
        status: 'Shipped',
        personalization: 'Image',
        color: 'info',
    },
    {
        id: 'NW-10479',
        customer: 'Radu Stan',
        email: 'radu.stan@example.com',
        date: 'Nov 22, 2026',
        items: 5,
        total: '132.40',
        payment: 'Apple Pay',
        status: 'Delivered',
        personalization: 'Text + Image',
        color: 'success',
    },
    {
        id: 'NW-10478',
        customer: 'Ioana Marin',
        email: 'ioana.marin@example.com',
        date: 'Nov 21, 2026',
        items: 1,
        total: '24.90',
        payment: 'Card',
        status: 'Cancelled',
        personalization: 'Text',
        color: 'warning',
    },
    {
        id: 'NW-10477',
        customer: 'Mihai Georgescu',
        email: 'mihai.georgescu@example.com',
        date: 'Nov 21, 2026',
        items: 2,
        total: '66.80',
        payment: 'Cash on delivery',
        status: 'Delivered',
        personalization: 'Image',
        color: 'danger',
    },
    {
        id: 'NW-10476',
        customer: 'Ana Constantin',
        email: 'ana.constantin@example.com',
        date: 'Nov 20, 2026',
        items: 4,
        total: '98.60',
        payment: 'Card',
        status: 'Refunded',
        personalization: 'Text + Image',
        color: 'secondary',
    },
    {
        id: 'NW-10475',
        customer: 'Victor Lungu',
        email: 'victor.lungu@example.com',
        date: 'Nov 20, 2026',
        items: 1,
        total: '19.90',
        payment: 'PayPal',
        status: 'Shipped',
        personalization: 'Text',
        color: 'primary',
    },
];

export const ORDER_STAT_CARDS = [
    {
        id: 'ordersPending',
        label: 'Pending',
        value: 12,
        display: '12',
        icon: 'clock',
        color: 'warning',
        trend: 'down',
        tone: 'success',
        change: '3',
        caption: 'fewer than yesterday',
        sparkline: [18, 16, 17, 15, 14, 15, 13, 12],
    },
    {
        id: 'ordersProduction',
        label: 'In production',
        value: 34,
        display: '34',
        icon: 'printer',
        color: 'primary',
        trend: 'up',
        change: '6',
        caption: 'since yesterday',
        sparkline: [22, 25, 24, 27, 29, 30, 31, 34],
    },
    {
        id: 'ordersShipped',
        label: 'Shipped',
        value: 58,
        display: '58',
        icon: 'truck',
        color: 'info',
        trend: 'up',
        change: '11%',
        caption: 'this week',
        sparkline: [40, 42, 45, 47, 50, 52, 55, 58],
    },
    {
        id: 'ordersDelivered',
        label: 'Delivered',
        value: 1742,
        display: '1,742',
        icon: 'check-circle',
        color: 'success',
        trend: 'up',
        change: '8.4%',
        sparkline: [1420, 1480, 1510, 1560, 1610, 1660, 1700, 1742],
    },
];

export const ORDER_STATUS_TABS = [
    { label: 'All', count: 1846 },
    { label: 'Pending', count: 12 },
    { label: 'Processing', count: 34 },
    { label: 'Shipped', count: 58 },
    { label: 'Delivered', count: 1742 },
];

export const ORDER_FILTERS = [
    {
        label: 'Payment',
        name: 'payment',
        options: ['Card', 'PayPal', 'Apple Pay', 'Cash on delivery'],
    },
    {
        label: 'Personalization',
        name: 'personalization',
        options: ['Text', 'Image', 'Text + Image'],
    },
];

export const PERSONALIZATION_STAT_CARDS = [
    {
        id: 'designsWaiting',
        label: 'Waiting for review',
        value: 8,
        display: '8',
        icon: 'clock',
        color: 'warning',
        trend: 'down',
        tone: 'success',
        change: '4',
        caption: 'fewer than yesterday',
        sparkline: [14, 13, 12, 12, 11, 10, 9, 8],
    },
    {
        id: 'designsApproved',
        label: 'Approved today',
        value: 46,
        display: '46',
        icon: 'check-circle',
        color: 'success',
        trend: 'up',
        change: '12%',
        caption: 'vs yesterday',
        sparkline: [31, 35, 33, 38, 40, 42, 44, 46],
    },
    {
        id: 'designsChanges',
        label: 'Changes requested',
        value: 5.4,
        display: '5.4',
        decimals: 1,
        suffix: '%',
        icon: 'edit',
        color: 'accent',
        trend: 'down',
        tone: 'success',
        change: '0.8%',
        sparkline: [7.1, 6.8, 6.5, 6.3, 6.0, 5.8, 5.6, 5.4],
    },
    {
        id: 'designsTime',
        label: 'Avg. review time',
        value: 18,
        display: '18',
        suffix: ' min',
        icon: 'zap',
        color: 'primary',
        trend: 'down',
        tone: 'success',
        change: '6 min',
        sparkline: [31, 29, 27, 25, 23, 21, 19, 18],
    },
];

export const PERSONALIZATION_FONTS = [
    { name: 'Bricolage Grotesque', share: 38, color: 'primary' },
    { name: 'Inter', share: 27, color: 'accent' },
    { name: 'Georgia', share: 21, color: 'warning' },
    { name: 'Courier New', share: 14, color: 'success' },
];

export const QUEUE = [
    {
        order: 'NW-10482',
        product: 'Custom Name T-Shirt',
        customer: 'Maria Ionescu',
        color: 'primary',
        type: 'Text + Image',
        detail: '“Team Maria 2026” + team-logo.png',
        submitted: '12 min ago',
        status: 'In review',
        warning: '',
    },
    {
        order: 'NW-10481',
        product: 'Custom Hoodie',
        customer: 'Alex Popescu',
        color: 'accent',
        type: 'Text',
        detail: '“Alex 23” · Bricolage Grotesque',
        submitted: '18 min ago',
        status: 'In review',
        warning: '',
    },
    {
        order: 'NW-10474',
        product: 'Photo Mug 330ml',
        customer: 'Diana Rusu',
        color: 'warning',
        type: 'Image',
        detail: 'wedding-photo.jpg · 640 × 480 px',
        submitted: '32 min ago',
        status: 'In review',
        warning: 'Low resolution image',
    },
    {
        order: 'NW-10471',
        product: 'Embroidered Cap',
        customer: 'Paul Neagu',
        color: 'success',
        type: 'Text',
        detail: '“Neagu Family Reunion”',
        submitted: '1 h ago',
        status: 'In review',
        warning: 'Text longer than embroidery area',
    },
    {
        order: 'NW-10469',
        product: 'Photo Poster A3',
        customer: 'Carmen Vlad',
        color: 'info',
        type: 'Image',
        detail: 'mountains.png · 3508 × 4961 px',
        submitted: '1 h ago',
        status: 'In review',
        warning: '',
    },
    {
        order: 'NW-10466',
        product: 'Personalized Tote Bag',
        customer: 'Sorin Matei',
        color: 'danger',
        type: 'Text + Image',
        detail: '“Book Club” + books.svg',
        submitted: '2 h ago',
        status: 'In review',
        warning: '',
    },
];

export const MEDIA_LABELS = ['Front (canvas)', 'Back', 'Detail', 'Lifestyle'];

export const PRODUCT_EDITOR_FONTS = [
    'Inter',
    'Bricolage Grotesque',
    'Georgia',
    'Courier New',
];

export const TEXT_COLOR_OPTIONS = [
    'Ink',
    'White',
    'Violet',
    'Coral',
    'Yellow',
    'Mint',
];

export const TEXT_COLOR_SWATCHES = {
    Ink: 'bg-[#2b2b2b]',
    White: 'bg-white',
    Violet: 'bg-[#7c5cbf]',
    Coral: 'bg-[#ef7b6a]',
    Yellow: 'bg-[#f2c94c]',
    Mint: 'bg-[#8fd3b6]',
};

export const PRINT_AREA_FIELDS = [
    { key: 'left', label: 'Left', value: 30 },
    { key: 'top', label: 'Top', value: 25 },
    { key: 'width', label: 'Width', value: 40 },
    { key: 'height', label: 'Height', value: 45 },
];

export const PERFORMANCE_CHART = {
    height: 180,
    colors: ['primary'],
    series: [
        { name: 'Units sold', data: [118, 134, 142, 129, 151, 166, 178, 192] },
    ],
    categories: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
};

export const PRODUCT_TABLE = [
    {
        name: 'Custom Name T-Shirt',
        sku: 'NW-TS-101',
        category: 'Apparel',
        price: '24.90',
        stock: 342,
        sold: 1284,
        revenue: '31,971',
        status: 'Active',
        personalization: 'Text + Image',
        color: 'primary',
    },
    {
        name: 'Photo Mug 330ml',
        sku: 'NW-MG-204',
        category: 'Home',
        price: '14.90',
        stock: 18,
        sold: 986,
        revenue: '14,691',
        status: 'Low stock',
        personalization: 'Image',
        color: 'accent',
    },
    {
        name: 'Engraved Phone Case',
        sku: 'NW-PC-310',
        category: 'Tech',
        price: '19.90',
        stock: 156,
        sold: 742,
        revenue: '14,766',
        status: 'Active',
        personalization: 'Text',
        color: 'info',
    },
    {
        name: 'Personalized Tote Bag',
        sku: 'NW-TB-118',
        category: 'Accessories',
        price: '17.50',
        stock: 0,
        sold: 611,
        revenue: '10,693',
        status: 'Out of stock',
        personalization: 'Text + Image',
        color: 'success',
    },
    {
        name: 'Custom Hoodie',
        sku: 'NW-HD-122',
        category: 'Apparel',
        price: '44.90',
        stock: 97,
        sold: 534,
        revenue: '23,977',
        status: 'Active',
        personalization: 'Text + Image',
        color: 'warning',
    },
    {
        name: 'Photo Poster A3',
        sku: 'NW-PS-407',
        category: 'Home',
        price: '22.00',
        stock: 260,
        sold: 488,
        revenue: '10,736',
        status: 'Active',
        personalization: 'Image',
        color: 'danger',
    },
    {
        name: 'Embroidered Cap',
        sku: 'NW-CP-133',
        category: 'Accessories',
        price: '21.90',
        stock: 9,
        sold: 362,
        revenue: '7,928',
        status: 'Low stock',
        personalization: 'Text',
        color: 'secondary',
    },
    {
        name: 'Monogram Notebook',
        sku: 'NW-NB-512',
        category: 'Stationery',
        price: '12.90',
        stock: 410,
        sold: 295,
        revenue: '3,806',
        status: 'Draft',
        personalization: 'Text',
        color: 'dark',
    },
];

export const PRODUCT_STAT_CARDS = [
    {
        id: 'productsTotal',
        label: 'Total products',
        value: 248,
        display: '248',
        icon: 'package',
        color: 'primary',
        trend: 'up',
        change: '14',
        caption: 'added this month',
        sparkline: [212, 218, 223, 229, 234, 238, 244, 248],
    },
    {
        id: 'productsCustom',
        label: 'Personalizable',
        value: 86,
        display: '86',
        suffix: '%',
        icon: 'palette',
        color: 'accent',
        trend: 'up',
        change: '4%',
        sparkline: [78, 79, 80, 82, 83, 84, 85, 86],
    },
    {
        id: 'productsLow',
        label: 'Low stock',
        value: 9,
        display: '9',
        icon: 'alert-triangle',
        color: 'warning',
        trend: 'up',
        tone: 'danger',
        change: '3',
        caption: 'since last week',
        sparkline: [4, 5, 5, 6, 7, 7, 8, 9],
    },
    {
        id: 'productsRating',
        label: 'Average rating',
        value: 4.7,
        display: '4.7',
        decimals: 1,
        icon: 'star',
        color: 'success',
        trend: 'up',
        change: '0.1',
        sparkline: [4.4, 4.5, 4.5, 4.6, 4.6, 4.6, 4.7, 4.7],
    },
];

export const PRODUCT_FILTERS = [
    {
        label: 'Category',
        name: 'category',
        options: ['Apparel', 'Home', 'Tech', 'Accessories', 'Stationery'],
    },
    {
        label: 'Status',
        name: 'status',
        options: ['Active', 'Low stock', 'Out of stock', 'Draft'],
    },
];

export const REPORTS_CRUMBS = [
    { label: 'Dashboard', url: '/admin/dashboard' },
    { label: 'Reports' },
];

export const REPORT_CARDS = [
    {
        id: 'reportRevenue',
        label: 'Gross revenue',
        value: 468900,
        display: '468,900',
        prefix: '$',
        icon: 'dollar',
        color: 'primary',
        trend: 'up',
        change: '23.2%',
        caption: 'vs FY 2025',
        format: 'currency',
        sparkline: [
            28400, 31200, 26800, 34500, 38100, 36900, 41200, 39800, 44600,
            47300, 51900, 48200,
        ],
    },
    {
        id: 'reportProfit',
        label: 'Net profit',
        value: 141300,
        display: '141,300',
        prefix: '$',
        icon: 'trending-up',
        color: 'success',
        trend: 'up',
        change: '28.9%',
        caption: 'vs FY 2025',
        format: 'currency',
        sparkline: [
            7900, 9100, 7200, 10300, 11600, 11000, 12700, 12100, 13900, 14800,
            16400, 14300,
        ],
    },
    {
        id: 'reportMargin',
        label: 'Profit margin',
        value: 30.1,
        display: '30.1',
        decimals: 1,
        suffix: '%',
        icon: 'percent',
        color: 'warning',
        trend: 'up',
        change: '1.4 pp',
        caption: 'vs FY 2025',
        format: 'percent',
        sparkline: [
            27.8, 29.2, 26.9, 29.9, 30.4, 29.8, 30.8, 30.4, 31.2, 31.3, 31.6,
            29.7,
        ],
    },
    {
        id: 'reportRefunds',
        label: 'Refund rate',
        value: 1.8,
        display: '1.8',
        decimals: 1,
        suffix: '%',
        icon: 'refresh',
        color: 'accent',
        trend: 'down',
        tone: 'success',
        change: '0.6 pp',
        caption: 'vs FY 2025',
        format: 'percent',
        sparkline: [2.6, 2.4, 2.5, 2.2, 2.1, 2.0, 2.0, 1.9, 1.9, 1.8, 1.7, 1.8],
    },
];

export const PROFIT_CHART = {
    type: 'line',
    height: 340,
    colors: ['primary', 'accent', 'success'],
    format: 'currency',
    series: [
        {
            name: 'Revenue',
            type: 'column',
            data: [
                28400, 31200, 26800, 34500, 38100, 36900, 41200, 39800, 44600,
                47300, 51900, 48200,
            ],
        },
        {
            name: 'Expenses',
            type: 'column',
            data: [
                20500, 22100, 19600, 24200, 26500, 25900, 28500, 27700, 30700,
                32500, 35500, 33900,
            ],
        },
        {
            name: 'Profit',
            type: 'line',
            data: [
                7900, 9100, 7200, 10300, 11600, 11000, 12700, 12100, 13900,
                14800, 16400, 14300,
            ],
        },
    ],
    categories: MONTHS,
};

export const EXPENSES = [
    { name: 'Blank products', amount: '$117.9k', share: 36, color: 'primary' },
    {
        name: 'Printing & materials',
        amount: '$72.1k',
        share: 22,
        color: 'accent',
    },
    { name: 'Shipping', amount: '$59.0k', share: 18, color: 'warning' },
    { name: 'Marketing', amount: '$45.9k', share: 14, color: 'success' },
    { name: 'Platform & payments', amount: '$32.8k', share: 10, color: 'info' },
];

export const EXPENSE_BREAKDOWN_CHART = {
    type: 'treemap',
    height: 260,
    colors: ['primary', 'accent', 'warning', 'success', 'info'],
    format: 'percent',
    distributed: true,
    legend: false,
    series: [
        {
            name: 'Expenses',
            data: [
                { x: 'Blank products', y: 36 },
                { x: 'Printing', y: 22 },
                { x: 'Shipping', y: 18 },
                { x: 'Marketing', y: 14 },
                { x: 'Platform', y: 10 },
            ],
        },
    ],
};

export const SUMMARY_ROWS = [
    {
        month: 'November',
        orders: 1385,
        revenue: '48,200',
        expenses: '33,900',
        profit: '14,300',
        margin: '29.7%',
        growth: '-7.1%',
        up: false,
    },
    {
        month: 'October',
        orders: 1491,
        revenue: '51,900',
        expenses: '35,500',
        profit: '16,400',
        margin: '31.6%',
        growth: '+9.7%',
        up: true,
    },
    {
        month: 'September',
        orders: 1359,
        revenue: '47,300',
        expenses: '32,500',
        profit: '14,800',
        margin: '31.3%',
        growth: '+6.1%',
        up: true,
    },
    {
        month: 'August',
        orders: 1282,
        revenue: '44,600',
        expenses: '30,700',
        profit: '13,900',
        margin: '31.2%',
        growth: '+12.1%',
        up: true,
    },
    {
        month: 'July',
        orders: 1144,
        revenue: '39,800',
        expenses: '27,700',
        profit: '12,100',
        margin: '30.4%',
        growth: '-3.4%',
        up: false,
    },
    {
        month: 'June',
        orders: 1184,
        revenue: '41,200',
        expenses: '28,500',
        profit: '12,700',
        margin: '30.8%',
        growth: '+11.7%',
        up: true,
    },
];

export const REPORTS = [
    {
        name: 'Sales by product',
        description: 'Units, revenue and margin per SKU',
        icon: 'package',
        color: 'primary',
        format: 'CSV',
    },
    {
        name: 'Orders export',
        description: 'All orders with personalization data',
        icon: 'cart',
        color: 'accent',
        format: 'CSV',
    },
    {
        name: 'Tax report',
        description: 'VAT collected per country',
        icon: 'percent',
        color: 'warning',
        format: 'PDF',
    },
    {
        name: 'Customer list',
        description: 'Contacts, segments and lifetime value',
        icon: 'users',
        color: 'success',
        format: 'CSV',
    },
    {
        name: 'Inventory valuation',
        description: 'Stock on hand at cost price',
        icon: 'archive',
        color: 'info',
        format: 'XLSX',
    },
];

export const DISTRIBUTION = [
    { stars: 5, count: 1248, share: 72 },
    { stars: 4, count: 312, share: 18 },
    { stars: 3, count: 104, share: 6 },
    { stars: 2, count: 41, share: 2 },
    { stars: 1, count: 29, share: 2 },
];

export const REVIEWS = [
    {
        name: 'Maria Ionescu',
        color: 'primary',
        product: 'Custom Name T-Shirt',
        stars: 5,
        date: 'Nov 22, 2026',
        status: 'Published',
        text: 'The print is sharp and the colors match the preview exactly. My team loved the shirts!',
        reply: 'Thank you, Maria! Good luck to the team this season.',
    },
    {
        name: 'Radu Stan',
        color: 'success',
        product: 'Photo Mug 330ml',
        stars: 4,
        date: 'Nov 21, 2026',
        status: 'Published',
        text: 'Great gift, the photo looks lovely. Delivery took one day longer than expected.',
        reply: '',
    },
    {
        name: 'Ioana Marin',
        color: 'warning',
        product: 'Embroidered Cap',
        stars: 2,
        date: 'Nov 20, 2026',
        status: 'In review',
        text: 'The embroidery is nice, but my text was shortened without asking me first.',
        reply: '',
    },
    {
        name: 'Elena Dumitru',
        color: 'info',
        product: 'Photo Poster A3',
        stars: 5,
        date: 'Nov 19, 2026',
        status: 'Published',
        text: 'Beautiful paper quality, arrived well protected. Will order again for Christmas.',
        reply: '',
    },
];

export const SENTIMENT_CHART = {
    type: 'line',
    height: 200,
    colors: ['warning'],
    format: 'number',
    decimals: 1,
    series: [{ name: 'Average rating', data: [4.4, 4.5, 4.5, 4.6, 4.6, 4.7] }],
    categories: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    options: { yaxis: { min: 4, max: 5, tickAmount: 2 }, markers: { size: 4 } },
};

export const SETTINGS_TABS = [
    {
        id: 'general',
        label: 'General',
        description: 'Store name, contact, currency',
        icon: 'settings',
    },
    {
        id: 'shipping',
        label: 'Shipping',
        description: 'Zones, rates, production time',
        icon: 'truck',
    },
    {
        id: 'payments',
        label: 'Payments',
        description: 'Providers and checkout',
        icon: 'credit-card',
    },
    {
        id: 'notifications',
        label: 'Notifications',
        description: 'Emails and alerts',
        icon: 'bell',
    },
];

export const SHIPPING_ZONES = [
    {
        name: 'Romania',
        methods: 'Standard courier, Express courier, Easybox',
        rate: 'from $4.90',
        free: 'Free over $50',
        status: 'Active',
    },
    {
        name: 'European Union',
        methods: 'Standard international',
        rate: 'from $9.90',
        free: 'Free over $100',
        status: 'Active',
    },
    {
        name: 'United Kingdom',
        methods: 'Standard international',
        rate: 'from $12.90',
        free: '-',
        status: 'Paused',
    },
];

export const PAYMENT_PROVIDERS = [
    {
        name: 'Card payments',
        description: 'Visa, Mastercard, Maestro',
        icon: 'credit-card',
        color: 'primary',
        status: 'Active',
        enabled: true,
    },
    {
        name: 'PayPal',
        description: 'Redirect to PayPal checkout',
        icon: 'globe',
        color: 'info',
        status: 'Active',
        enabled: true,
    },
    {
        name: 'Apple Pay & Google Pay',
        description: 'Express checkout on mobile',
        icon: 'smartphone',
        color: 'dark',
        status: 'Active',
        enabled: true,
    },
    {
        name: 'Cash on delivery',
        description: 'Extra fee: $2.00',
        icon: 'dollar',
        color: 'success',
        status: 'Paused',
        enabled: false,
    },
];

export const NOTIFICATION_EVENTS = [
    { key: 'new_order', label: 'New order placed', email: true, app: true },
    {
        key: 'design_uploaded',
        label: 'Design waiting for approval',
        email: false,
        app: true,
    },
    { key: 'low_stock', label: 'Product low on stock', email: true, app: true },
    {
        key: 'new_review',
        label: 'New customer review',
        email: false,
        app: true,
    },
    {
        key: 'refund_request',
        label: 'Refund requested',
        email: true,
        app: true,
    },
    {
        key: 'daily_report',
        label: 'Daily sales report',
        email: true,
        app: false,
    },
];

export const MEMBERS = [
    {
        name: 'Andreea Pop',
        role: 'Store manager',
        email: 'andreea.pop@example.com',
        color: 'primary',
        status: 'Active',
        tasks: 14,
        lastSeen: 'Online now',
    },
    {
        name: 'Bogdan Ilie',
        role: 'Designer',
        email: 'bogdan.ilie@example.com',
        color: 'accent',
        status: 'Active',
        tasks: 32,
        lastSeen: '5 min ago',
    },
    {
        name: 'Cristina Toma',
        role: 'Fulfilment',
        email: 'cristina.toma@example.com',
        color: 'success',
        status: 'Active',
        tasks: 27,
        lastSeen: '1 h ago',
    },
    {
        name: 'Dan Moraru',
        role: 'Support',
        email: 'dan.moraru@example.com',
        color: 'info',
        status: 'Active',
        tasks: 19,
        lastSeen: 'Yesterday',
    },
    {
        name: 'Eva Niculescu',
        role: 'Designer',
        email: 'eva.niculescu@example.com',
        color: 'warning',
        status: 'Invited',
        tasks: 0,
        lastSeen: 'Invite sent Nov 21',
    },
    {
        name: 'Florin Dinu',
        role: 'Admin',
        email: 'florin.dinu@example.com',
        color: 'danger',
        status: 'Active',
        tasks: 6,
        lastSeen: '3 h ago',
    },
];

export const ROLES = ['Admin', 'Manager', 'Designer', 'Fulfilment', 'Support'];

export const PERMISSIONS = [
    {
        name: 'View dashboard & analytics',
        access: [true, true, true, true, true],
    },
    { name: 'Manage orders', access: [true, true, false, true, true] },
    { name: 'Approve designs', access: [true, true, true, false, false] },
    {
        name: 'Edit products & prices',
        access: [true, true, false, false, false],
    },
    { name: 'Manage inventory', access: [true, true, false, true, false] },
    { name: 'Issue refunds', access: [true, true, false, false, true] },
    {
        name: 'Manage team & settings',
        access: [true, false, false, false, false],
    },
];

export const TEAM_WORKLOAD_CHART = {
    type: 'bar',
    height: 300,
    horizontal: true,
    distributed: true,
    legend: false,
    colors: ['accent', 'success', 'info', 'primary', 'danger'],
    format: 'number',
    series: [{ name: 'Tasks', data: [32, 27, 19, 14, 6] }],
    categories: ['Bogdan', 'Cristina', 'Dan', 'Andreea', 'Florin'],
};

export const ICON_PATHS = {
    archive: (
        <>
            <polyline points="21 8 21 21 3 21 3 8" />
            <rect x="1" y="3" width="22" height="5" />
            <line x1="10" y1="12" x2="14" y2="12" />
        </>
    ),
    'bar-chart': (
        <>
            <line x1="12" y1="20" x2="12" y2="10" />
            <line x1="18" y1="20" x2="18" y2="4" />
            <line x1="6" y1="20" x2="6" y2="16" />
        </>
    ),
    lock: (
        <>
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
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
    search: (
        <>
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </>
    ),
    user: (
        <>
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
        </>
    ),
    menu: (
        <>
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
        </>
    ),
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    mail: (
        <>
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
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
    logout: (
        <>
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
        </>
    ),
    tag: (
        <>
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
            <line x1="7" y1="7" x2="7.01" y2="7" />
        </>
    ),
    plus: (
        <>
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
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
    activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
    'trending-up': (
        <>
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
        </>
    ),
    'arrow-up-right': (
        <>
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
        </>
    ),
    'arrow-down-right': (
        <>
            <line x1="7" y1="7" x2="17" y2="17" />
            <polyline points="17 7 17 17 7 17" />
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
    'user-plus': (
        <>
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="8.5" cy="7" r="4" />
            <line x1="20" y1="8" x2="20" y2="14" />
            <line x1="23" y1="11" x2="17" y2="11" />
        </>
    ),
    cart: (
        <>
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </>
    ),
    dollar: (
        <>
            <line x1="12" y1="1" x2="12" y2="23" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </>
    ),
    layers: (
        <>
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
        </>
    ),
    megaphone: (
        <>
            <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </>
    ),
    message: (
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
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
    settings: (
        <>
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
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
    'alert-triangle': (
        <>
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
        </>
    ),
    'chevron-down': <polyline points="6 9 12 15 18 9" />,
    'external-link': (
        <>
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
        </>
    ),
    copy: (
        <>
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </>
    ),
    check: <polyline points="20 6 9 17 4 12" />,
    'credit-card': (
        <>
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
            <line x1="1" y1="10" x2="23" y2="10" />
        </>
    ),
    download: (
        <>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
        </>
    ),
    phone: (
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    ),
    printer: (
        <>
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
        </>
    ),
    refresh: (
        <>
            <polyline points="23 4 23 10 17 10" />
            <polyline points="1 20 1 14 7 14" />
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </>
    ),
    truck: (
        <>
            <rect x="1" y="3" width="15" height="13" />
            <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
            <circle cx="5.5" cy="18.5" r="2.5" />
            <circle cx="18.5" cy="18.5" r="2.5" />
        </>
    ),
    'check-circle': (
        <>
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
        </>
    ),
    'chevron-left': <polyline points="15 18 9 12 15 6" />,
    'chevron-right': <polyline points="9 18 15 12 9 6" />,
    clock: (
        <>
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
        </>
    ),
    eye: (
        <>
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
        </>
    ),
    more: (
        <>
            <circle cx="12" cy="12" r="1" />
            <circle cx="19" cy="12" r="1" />
            <circle cx="5" cy="12" r="1" />
        </>
    ),
    'x-circle': (
        <>
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
        </>
    ),
    close: (
        <>
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
        </>
    ),
    upload: (
        <>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
        </>
    ),
    edit: (
        <>
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </>
    ),
    star: (
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    ),
    trash: (
        <>
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </>
    ),
    percent: (
        <>
            <line x1="19" y1="5" x2="5" y2="19" />
            <circle cx="6.5" cy="6.5" r="2.5" />
            <circle cx="17.5" cy="17.5" r="2.5" />
        </>
    ),
    'star-fill': (
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    ),
    globe: (
        <>
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </>
    ),
    smartphone: (
        <>
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
            <line x1="12" y1="18" x2="12.01" y2="18" />
        </>
    ),
};
