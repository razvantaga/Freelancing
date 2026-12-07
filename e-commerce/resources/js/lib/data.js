// Mock categories
export const categories = [
    {
        id: 1,
        name: 'Clothing',
        description: 'Wear something personal',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
        href: '/category/clothing',
    },
    {
        id: 2,
        name: 'Accessories',
        description: 'Little details that matter',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
        href: '/category/accessories',
    },
    {
        id: 3,
        name: 'Mugs & Drinkware',
        description: 'Make every day special',
        image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800',
        href: '/category/mugs',
    },
    {
        id: 4,
        name: 'Personalized Gifts',
        description: 'Made for someone special',
        image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800',
        href: '/category/gifts',
    },
];

// Mock products
export const products = [
    {
        id: 1,
        name: 'Personalized Classic T-Shirt',
        category: 'Clothing',
        price: 29.99,
        compareAtPrice: 39.99,
        badge: 'Bestseller',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
    },
    {
        id: 2,
        name: 'Custom Ceramic Mug',
        category: 'Drinkware',
        price: 18.5,
        badge: 'Popular',
        image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800',
    },
    {
        id: 3,
        name: 'Personalized Canvas Tote',
        category: 'Accessories',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800',
    },
    {
        id: 4,
        name: 'Custom Gift Box',
        category: 'Gifts',
        price: 34.99,
        image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800',
    },
];

// Benefits
export const benefits = [
    {
        number: '01',
        title: 'Made personal',
        description:
            'Add your own text, names or ideas and create something that feels truly yours.',
    },
    {
        number: '02',
        title: 'Made with care',
        description:
            'Every detail matters. We focus on quality, thoughtful design and careful finishing.',
    },
    {
        number: '03',
        title: 'Made to be gifted',
        description:
            'Discover meaningful gifts for birthdays, celebrations and everyday moments.',
    },
];

// Testimonials
export const testimonials = [
    {
        id: 1,
        name: 'Alexandra M.',
        location: 'Bucharest',
        rating: 5,
        text: 'The mug turned out exactly how I imagined it. Such a lovely gift and beautifully made.',
    },
    {
        id: 2,
        name: 'Andrei P.',
        location: 'Cluj-Napoca',
        rating: 5,
        text: 'I really enjoyed the customization process. The final product exceeded my expectations.',
    },
    {
        id: 3,
        name: 'Maria D.',
        location: 'Iași',
        rating: 5,
        text: 'A simple but meaningful gift. Everything looked great and the quality was excellent.',
    },
];

export const currency = '€';

export const stats = [
    { value: '2018', label: 'The year we started' },
    { value: '25+', label: 'Unique products' },
    { value: '12k+', label: 'Happy customers' },
    { value: '8', label: 'Countries reached' },
];

export const values = [
    {
        number: '01',
        title: 'Thoughtful design',
        text: 'We believe everyday objects can be more meaningful. Every product starts with a simple idea and attention to detail.',
    },
    {
        number: '02',
        title: 'Made with care',
        text: 'We focus on quality, carefully selected materials and thoughtful finishing, so every product feels special.',
    },
    {
        number: '03',
        title: 'Personal expression',
        text: 'Your ideas make our products unique. We give you the freedom to create something that reflects your personality.',
    },
];

export const team = [
    {
        id: 1,
        name: 'Alex Morgan',
        role: 'Founder & Creative Director',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600',
    },
    {
        id: 2,
        name: 'Sarah Williams',
        role: 'Product Designer',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600',
    },
    {
        id: 3,
        name: 'Daniel Carter',
        role: 'Production Manager',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600',
    },
    {
        id: 4,
        name: 'Emma Wilson',
        role: 'Customer Experience',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600',
    },
];

export const initialCartItems = [
    {
        id: 1,
        name: 'Personalized Classic T-Shirt',
        category: 'Clothing',
        price: 29.99,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
        customization: {
            color: 'Natural',
            size: 'M',
            text: 'Best Dad Ever',
        },
    },
    {
        id: 2,
        name: 'Personalized Ceramic Mug',
        category: 'Home & Living',
        price: 18.5,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500',
        customization: {
            color: 'White',
            text: 'Morning Coffee',
        },
    },
    {
        id: 3,
        name: 'Custom Canvas Tote Bag',
        category: 'Accessories',
        price: 24.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500',
        customization: {
            color: 'Beige',
        },
    },
];

export const contactItems = [
    {
        icon: 'map-pin',
        title: 'Visit us',
        lines: ['12 Market Street', '010101 Bucharest, Romania'],
    },
    {
        icon: 'phone',
        title: 'Call us',
        lines: ['+40 700 000 000', 'Mon-Fri, 9:00-18:00'],
    },
    {
        icon: 'mail',
        title: 'Email us',
        lines: ['hello@example.com', 'Reply within 24 hours'],
    },
    {
        icon: 'clock',
        title: 'Store hours',
        lines: ['Mon-Sat: 10:00-20:00', 'Sun: 11:00-18:00'],
    },
];

export const contactSubjects = [
    { value: 'order', label: 'My order' },
    { value: 'returns', label: 'Returns & refunds' },
    { value: 'product', label: 'Product question' },
    { value: 'other', label: 'Something else' },
];

export const initialContactFormData = {
    name: '',
    email: '',
    subject: '',
    order_number: '',
    message: '',
    consent: false,
};

export const contactFieldClass =
    'w-full border border-brand/15 bg-white px-4 py-3 text-sm text-brand outline-none transition-colors placeholder:text-brand-muted/50 focus:border-brand';

export const demoCartItems = [
    {
        id: 1,
        name: 'Personalized Classic T-Shirt',
        price: 29.99,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
        variant: 'Size M',
    },
    {
        id: 2,
        name: 'Personalized Canvas Tote',
        price: 18.5,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400',
        variant: 'Natural',
    },
];

export const checkoutShippingMethods = [
    {
        id: 'standard',
        title: 'Standard delivery',
        description: '2–4 working days',
        price: 0,
    },
    {
        id: 'express',
        title: 'Express delivery',
        description: 'Next working day',
        price: 9,
    },
    {
        id: 'pickup',
        title: 'Pick up from locker',
        description: '1–3 working days',
        price: 3,
    },
];

export const checkoutPaymentMethods = [
    {
        id: 'card',
        title: 'Credit or debit card',
        description:
            "Card details are entered on the payment provider's secure page.",
    },
    {
        id: 'paypal',
        title: 'PayPal',
        description:
            'You will be redirected to PayPal to complete your purchase.',
    },
    {
        id: 'cod',
        title: 'Cash on delivery',
        description: 'Pay the courier when your order arrives.',
    },
];

export const checkoutCountries = [
    { value: 'RO', label: 'Romania' },
    { value: 'DE', label: 'Germany' },
    { value: 'FR', label: 'France' },
    { value: 'IT', label: 'Italy' },
];

export const initialCheckoutFormData = {
    email: '',
    newsletter: false,
    firstName: '',
    lastName: '',
    address: '',
    address2: '',
    country: 'RO',
    city: '',
    postalCode: '',
    phone: '',
    billingSame: true,
};

export const checkoutBreadcrumbItems = [
    { label: 'Cart', href: '/cart' },
    { label: 'Checkout' },
];

export const initialComments = [
    {
        id: 1,
        initials: 'MR',
        name: 'Maria R.',
        date: 'Nov 13, 2026',
        text: 'Really useful list. I would swap the white shirt for a light blue one, it is easier to keep clean.',
        replies: [
            {
                id: 2,
                initials: 'SD',
                name: 'Sofia Dumitru',
                date: 'Nov 13, 2026',
                text: 'Great tip, Maria! Light blue works just as well with all the neutrals.',
            },
        ],
    },
    {
        id: 3,
        initials: 'CB',
        name: 'Cristian B.',
        date: 'Nov 14, 2026',
        text: 'Started with the sneakers and the coat. Already notice I spend less time choosing outfits.',
        replies: [],
    },
];

export const article = {
    slug: 'building-a-timeless-wardrobe',
    author: 'Sofia Dumitru',
    dateTime: '2026-11-12',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600',
    imageAlt: 'A carefully curated selection of timeless wardrobe pieces',
    hasFullContent: true,
};

export const initialBlogCommentFormData = {
    name: '',
    email: '',
    comment: '',
};

export const blogBreadcrumbItems = [{ label: 'Journal', href: '/blogs' }];

export const productBreadcrumbItems = [{ label: 'Shop', href: '/shop' }];

export const demoProduct = {
    id: 1,
    name: 'Linen Relaxed Shirt',
    slug: 'linen-relaxed-shirt',
    category: 'Men',
    subcategory: 'Shirts',
    sku: 'NW-LRS-001',
    price: 49,
    oldPrice: 69,
    rating: 4.5,
    reviews: 128,
    badge: 'Bestseller',
    inStock: true,
    description:
        'A relaxed-fit shirt woven from 100% European linen. Garment-washed for a soft, lived-in feel from the first wear.',
    material: '100% European linen',
    fit: 'Relaxed',
    care: 'Machine wash at 30°C, do not tumble dry',
    origin: 'Made in Portugal',
    colors: [
        { name: 'Sand', value: 'sand', hex: '#c5b49b' },
        { name: 'Navy', value: 'navy', hex: '#26364b' },
        { name: 'White', value: 'white', hex: '#ffffff' },
    ],
    sizes: [
        { value: 'XS', available: true },
        { value: 'S', available: true },
        { value: 'M', available: true },
        { value: 'L', available: true },
        { value: 'XL', available: false },
    ],
    images: [
        {
            src: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=1000',
            alt: 'Linen shirt front view',
        },
        {
            src: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=1000',
            alt: 'Linen shirt detail',
        },
        {
            src: 'https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=1000',
            alt: 'Linen shirt styling',
        },
        {
            src: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1000',
            alt: 'Linen shirt on model',
        },
    ],
    descriptionDetails: [
        'Cut for a relaxed, easy fit, this shirt is woven from European flax linen and garment-washed for softness.',
        'A classic point collar, a single chest pocket and natural buttons keep it versatile enough for the office and the weekend.',
    ],
    features: [
        'Relaxed fit, true to size',
        'Single chest pocket',
        'Curved hem, can be worn tucked or untucked',
        'Model is 185 cm and wears size M',
    ],
};

export const demoReviews = [
    {
        id: 1,
        name: 'Mihai R.',
        date: 'Nov 2, 2026',
        rating: 5,
        title: 'Perfect summer shirt',
        text: 'Breathable, well cut and the colour is exactly as pictured. Ordered my usual size M.',
    },
    {
        id: 2,
        name: 'Alex T.',
        date: 'Oct 18, 2026',
        rating: 4,
        title: 'Great quality',
        text: 'Lovely fabric. Slightly longer than expected, but works well untucked.',
    },
    {
        id: 3,
        name: 'George V.',
        date: 'Sep 30, 2026',
        rating: 5,
        title: 'Bought a second one',
        text: 'Washes well and gets softer every time. Already ordered it in navy.',
    },
];

export const productTabs = [
    { id: 'description', label: 'Description' },
    { id: 'specifications', label: 'Specifications' },
    { id: 'reviews', label: 'Reviews' },
];

export const initialReviewForm = {
    name: '',
    rating: '',
    text: '',
};

export const categoryPageSize = 12;
export const categorySizes = ['XS', 'S', 'M', 'L', 'XL'];

export const categoryColors = [
    { name: 'Black', value: 'black', hex: '#171717' },
    { name: 'White', value: 'white', hex: '#ffffff' },
    { name: 'Grey', value: 'grey', hex: '#9ca3af' },
    { name: 'Blue', value: 'blue', hex: '#3b82f6' },
    { name: 'Green', value: 'green', hex: '#16a34a' },
    { name: 'Red', value: 'red', hex: '#dc2626' },
];

export const categorySortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest' },
    { value: 'price-asc', label: 'Price: low to high' },
    { value: 'price-desc', label: 'Price: high to low' },
    { value: 'rating', label: 'Top rated' },
];

export const demoOrder = {
    isDemo: true,
    number: 'NW-104582',
    status: 'Demo only',
    email: 'ana.popescu@example.com',
    createdAt: 'November 28, 2026',
    items: [
        {
            id: 1,
            name: 'Personalized Classic T-Shirt',
            variant: 'Size M',
            customization: 'Text: Stay Original',
            price: 29.99,
            quantity: 2,
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
        },
        {
            id: 2,
            name: 'Personalized Canvas Tote',
            variant: 'Natural',
            customization: 'Text: Your Everyday Bag',
            price: 18.5,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400',
        },
    ],
    subtotal: 78.48,
    shipping: 0,
    total: 78.48,
    shippingAddress: {
        firstName: 'Ana',
        lastName: 'Popescu',
        address: '12 Market Street',
        address2: 'Apt. 4',
        postalCode: '010101',
        city: 'Bucharest',
        country: 'Romania',
        phone: '+40 700 000 000',
    },
    payment: {
        method: 'Credit or debit card',
        status: 'Not processed - demo only',
    },
    delivery: {
        method: 'Standard delivery',
        estimate: '2–4 working days',
    },
};

export const initialWishlistProducts = [
    products[1],
    products[4],
    products[5],
    products[6],
].filter(Boolean);

export const faqGroups = [
    {
        id: 'orders',
        title: 'Orders',
        items: [
            {
                question: 'How do I track my order?',
                answer: 'Once your order ships you will receive an email with a tracking link. You can also follow it from the Orders section of your account.',
            },
            {
                question: 'Can I change or cancel my order?',
                answer: 'You can change or cancel an order within 1 hour of placing it. After that it is already being prepared for shipping.',
            },
        ],
    },
    {
        id: 'shipping',
        title: 'Shipping',
        items: [
            {
                question: 'How long does delivery take?',
                answer: 'Standard delivery takes 2-4 working days. Express delivery arrives the next working day for orders placed before 14:00.',
            },
            {
                question: 'Do you ship internationally?',
                answer: 'We currently ship to all EU countries. Shipping costs and times are shown at checkout.',
            },
        ],
    },
    {
        id: 'returns',
        title: 'Returns & refunds',
        items: [
            {
                question: 'What is your return policy?',
                answer: 'You have 30 days from delivery to return unworn items with their tags attached. Returns are free.',
            },
            {
                question: 'When will I get my refund?',
                answer: 'Refunds are issued to the original payment method within 5 working days after we receive your return.',
            },
        ],
    },
    {
        id: 'payment',
        title: 'Payment',
        items: [
            {
                question: 'Which payment methods do you accept?',
                answer: 'Visa, Mastercard, PayPal, Apple Pay and cash on delivery.',
            },
            {
                question: 'Is my payment information secure?',
                answer: 'Yes. Payments are processed by a certified payment provider and we never store your card details.',
            },
        ],
    },
];

export const blogPageSize = 6;

export const blogPosts = [
    {
        id: 1,
        slug: 'creating-a-personalized-gift',
        title: 'The Art of Creating a Personalized Gift',
        category: 'Stories',
        date: 'November 28, 2026',
        excerpt:
            'Discover how small personal details can transform an ordinary gift into something truly meaningful and unforgettable.',
        image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=900',
        tags: ['personalized gifts', 'stories', 'gift ideas'],
    },
    {
        id: 2,
        slug: 'choosing-the-perfect-material',
        title: 'Choosing the Perfect Material for Your Product',
        category: 'Guides',
        date: 'November 22, 2026',
        excerpt:
            'From soft cotton to natural linen, learn how to choose materials that combine comfort, quality and timeless appeal.',
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900',
        tags: ['linen', 'materials', 'guides'],
    },
    {
        id: 3,
        slug: 'how-to-care-for-your-favorites',
        title: 'How to Care for Your Favorite Everyday Pieces',
        category: 'Care',
        date: 'November 18, 2026',
        excerpt:
            'A few simple habits can help your favorite products stay beautiful for longer. Here is everything you need to know.',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900',
        tags: ['care tips', 'everyday', 'guides'],
    },
    {
        id: 4,
        slug: 'building-a-timeless-wardrobe',
        title: 'Building a Timeless and Thoughtful Wardrobe',
        category: 'Style guide',
        date: 'November 12, 2026',
        excerpt:
            'Explore the essentials of a versatile wardrobe and learn why choosing fewer, better things makes a difference.',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900',
        tags: ['capsule wardrobe', 'style', 'winter'],
    },
    {
        id: 5,
        slug: 'our-approach-to-sustainability',
        title: 'A More Thoughtful Approach to Everyday Living',
        category: 'Sustainability',
        date: 'November 05, 2026',
        excerpt:
            'We believe meaningful products should be made with care. Discover the values behind our approach to thoughtful shopping.',
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=900',
        tags: ['sustainability', 'everyday', 'stories'],
    },
    {
        id: 6,
        slug: 'the-details-that-make-a-difference',
        title: 'The Little Details That Make a Big Difference',
        category: 'Stories',
        date: 'October 29, 2026',
        excerpt:
            'Sometimes it is the smallest details that make a product feel special. Take a closer look at our creative process.',
        image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900',
        tags: ['stories', 'personalized gifts', 'inspiration'],
    },
    {
        id: 7,
        slug: 'a-guide-to-natural-fabrics',
        title: 'A Simple Guide to Natural Fabrics',
        category: 'Guides',
        date: 'October 21, 2026',
        excerpt:
            'Understand the differences between popular natural fabrics and find the right option for your everyday needs.',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900',
        tags: ['linen', 'materials', 'guides'],
    },
    {
        id: 8,
        slug: 'keeping-your-products-beautiful',
        title: 'Simple Habits for Products That Last',
        category: 'Care',
        date: 'October 14, 2026',
        excerpt:
            'Practical tips for cleaning, storing and maintaining the products you love, so you can enjoy them for years.',
        image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900',
        tags: ['care tips', 'everyday', 'guides'],
    },
];

export const blogTopics = [
    { name: 'Style guide', count: 12 },
    { name: 'Care', count: 6 },
    { name: 'Stories', count: 9 },
    { name: 'Sustainability', count: 7 },
    { name: 'Guides', count: 5 },
];

export const blogTags = [
    'linen',
    'leather',
    'capsule wardrobe',
    'winter',
    'sneakers',
    'care tips',
];

export const termsSections = [
    {
        number: '01',
        title: 'General information',
        paragraphs: [
            'These Terms & Conditions govern your access to and use of the Northwind online store, including the purchase of products offered through our website.',
            'By browsing our website or placing an order, you agree to comply with these terms. If you do not agree with them, please do not use our website.',
            'The store is operated by [Legal company name], registered in [Country], with registered office at [Business address]. You can contact us through our Contact page.',
        ],
    },
    {
        number: '02',
        title: 'Products and descriptions',
        paragraphs: [
            'We make every reasonable effort to display our products, descriptions, colours, dimensions and other details as accurately as possible.',
            'Please note that colours and product appearance may vary slightly depending on your screen settings, lighting conditions or the materials used.',
            'Product images are provided for illustrative purposes. Any significant differences between the product description and the delivered product will be handled in accordance with applicable consumer protection laws.',
        ],
    },
    {
        number: '03',
        title: 'Personalized products',
        paragraphs: [
            'Certain products available in our store can be customized according to your preferences, including text, names, colours, images or other options offered on the product page.',
            'You are responsible for checking the spelling, wording, uploaded images and customization details before submitting your order.',
            'By submitting a personalized order, you confirm that the information and materials you provide are accurate and that you have the necessary rights or permissions to use them.',
            'We reserve the right to refuse customization requests containing unlawful, offensive or infringing content.',
            'Products made to your specifications or clearly personalized may be excluded from the statutory right of withdrawal, as provided by applicable law. This exception does not affect your rights if a product is defective, damaged or does not conform to your order.',
        ],
    },
    {
        number: '04',
        title: 'Orders and contract formation',
        paragraphs: [
            'When you place an order, you are submitting an offer to purchase the selected products under these Terms & Conditions.',
            'After submitting your order, you will receive an email confirming that we have received it. This automated message does not necessarily mean that your order has been accepted.',
            'The contract is concluded when we confirm acceptance of your order on a durable medium, such as an order confirmation email.',
            'We reserve the right to reject or cancel an order where there are reasonable grounds to do so, including product availability issues, obvious pricing errors, incomplete information or suspected fraudulent activity. If payment has already been collected, any applicable refund will be processed.',
            'Please make sure your contact and delivery details are correct before completing your purchase.',
        ],
    },
    {
        number: '05',
        title: 'Prices and payment',
        paragraphs: [
            'All prices are displayed in the currency indicated on the website. Applicable taxes are included or displayed as required by law.',
            'Shipping and any additional charges are shown during checkout before you submit your order.',
            'We accept the payment methods displayed at checkout. Payment must be completed according to the selected method and the instructions provided during the ordering process.',
            'For cash on delivery orders, payment is made to the delivery provider when the package is delivered.',
            'We take reasonable steps to ensure that product prices are accurate. If an obvious pricing error is identified, we will contact you before processing the order.',
        ],
    },
    {
        number: '06',
        title: 'Shipping and delivery',
        paragraphs: [
            'Available delivery methods, estimated delivery times and shipping costs are displayed during checkout.',
            'Delivery estimates are indicative and may be affected by courier operations, public holidays, weather conditions or other circumstances beyond our reasonable control.',
            'Personalized products may require additional preparation or production time. Where relevant, this will be communicated on the product page or during the ordering process.',
            'For more information about delivery methods and returns, please visit our Shipping & Returns page.',
        ],
    },
    {
        number: '07',
        title: 'Right of withdrawal and returns',
        paragraphs: [
            'Where the statutory right of withdrawal applies, consumers purchasing online generally have 14 days from receiving the goods to withdraw from the contract without giving a reason.',
            "The right of withdrawal does not apply to certain categories of goods specified by law, including products made to the consumer's specifications or clearly personalized.",
            'This exception may apply, for example, to a product produced with a name, message, image or other individual customization requested by the customer.',
            'The exception does not remove your legal rights regarding defective, damaged or non-conforming products.',
            'Where withdrawal is permitted, the customer must follow the applicable return procedure and may be responsible for the direct cost of returning the goods, where legally permitted and properly communicated.',
            'For complete instructions, please consult our Shipping & Returns page.',
        ],
    },
    {
        number: '08',
        title: 'Product conformity and complaints',
        paragraphs: [
            'We are responsible for ensuring that products supplied to consumers conform to the applicable legal requirements.',
            'If your order arrives damaged, defective or different from what you ordered, please contact us and provide your order number together with a description of the issue. Photographs may help us assess the situation.',
            'We will review your complaint and inform you about the appropriate solution in accordance with applicable consumer protection and conformity rules.',
            'Nothing in these terms limits or excludes mandatory consumer rights provided by applicable law.',
        ],
    },
    {
        number: '09',
        title: 'Website use and intellectual property',
        paragraphs: [
            'All website content, including text, photographs, graphics, logos, product designs and other materials, is protected by applicable intellectual property laws.',
            'You may use the website for personal and lawful shopping purposes. You may not reproduce, distribute, modify or commercially exploit website content without prior written permission from the relevant rights holder.',
            'You must not use the website in a way that could damage its operation, compromise its security or interfere with other users.',
        ],
    },
    {
        number: '10',
        title: 'Personal data and privacy',
        paragraphs: [
            'We process personal information in connection with orders, customer support and other store activities in accordance with applicable data protection laws.',
            'For details about the information we collect, how we use it and the rights available to you, please read our Privacy Policy.',
        ],
    },
    {
        number: '11',
        title: 'Limitation of liability',
        paragraphs: [
            'We make reasonable efforts to keep our website available and its information accurate. However, we cannot guarantee uninterrupted access or that the website will always be free from errors.',
            'To the extent permitted by law, we are not responsible for indirect losses arising from the use of the website or circumstances outside our reasonable control.',
            'Nothing in these terms excludes or limits liability where such exclusion or limitation is prohibited by law, including mandatory consumer rights.',
        ],
    },
    {
        number: '12',
        title: 'Applicable law and disputes',
        paragraphs: [
            'These Terms & Conditions are governed by the laws applicable to the seller and the transaction, without prejudice to mandatory consumer protection provisions that apply to consumers in their country of residence.',
            'If you have a concern about an order, we encourage you to contact us first so that we can try to resolve the matter directly.',
            'You also retain the right to contact the competent consumer protection authorities or use any other dispute resolution mechanisms available under applicable law.',
        ],
    },
    {
        number: '13',
        title: 'Changes to these terms',
        paragraphs: [
            'We may update these Terms & Conditions from time to time to reflect changes in our business, website or applicable legal requirements.',
            'The latest version will always be published on this page, together with its updated date. Changes will not retroactively affect orders already concluded, except where required by law.',
        ],
    },
];

export const privacySections = [
    {
        id: 'information-we-collect',
        number: '01',
        title: 'Information we collect',
        paragraphs: [
            'We collect personal information that you provide directly when creating an account, placing an order, subscribing to our newsletter or contacting our team.',
            'Depending on how you interact with our store, this information may include:',
        ],
        list: [
            'Identity information, such as your first name and last name.',
            'Contact details, including your email address and phone number.',
            'Billing and delivery information, such as your postal address and country.',
            'Order information, including purchased products, order history and payment status.',
            'Personalization details you provide for customized products, such as names, messages, images or other design instructions.',
            'Communication details, including messages and information shared with our customer support team.',
        ],
        footer: 'Payment card details are handled by our payment service providers. We do not intend to store complete payment card numbers or security codes on our own servers.',
    },
    {
        id: 'how-we-use-information',
        number: '02',
        title: 'How we use your information',
        paragraphs: [
            'We use your personal information only for purposes related to operating our store, fulfilling your requests and meeting our legal obligations.',
        ],
        list: [
            'To create and manage your customer account.',
            'To process, confirm and deliver your orders.',
            'To produce and personalize products according to your instructions.',
            'To process payments, refunds and returns.',
            'To respond to questions and provide customer support.',
            'To send order updates and other important service communications.',
            'To send promotional emails when you have chosen to receive them.',
            'To improve our website, products and shopping experience.',
            'To prevent fraud, protect our store and comply with applicable laws.',
        ],
    },
    {
        id: 'legal-basis',
        number: '03',
        title: 'Legal basis for processing',
        paragraphs: [
            'Under the General Data Protection Regulation (GDPR), we process your personal data only when we have a valid legal basis to do so.',
        ],
        list: [
            'Contract: processing is necessary to fulfil your order, manage your account or provide a service you requested.',
            'Legal obligation: processing is necessary to comply with tax, accounting, consumer protection or other legal requirements.',
            'Legitimate interests: processing may be necessary to secure our store, prevent fraud and improve our services, provided your rights and interests are respected.',
            'Consent: we rely on your consent when sending optional marketing communications or using non-essential cookies where required.',
        ],
    },
    {
        id: 'sharing-information',
        number: '04',
        title: 'Who we share your information with',
        paragraphs: [
            'We do not sell, rent or trade your personal information. We share it only when necessary to operate our store and provide the services you request.',
        ],
        list: [
            'Payment providers, to securely process transactions and refunds.',
            'Courier and delivery companies, to deliver your orders.',
            'Hosting and infrastructure providers, to keep our website and services running.',
            'Email and communication providers, to send order confirmations and respond to enquiries.',
            'Professional advisers or public authorities, where disclosure is required by law.',
        ],
        footer: 'Our service providers are expected to process personal information only for the purposes for which it is shared and in accordance with applicable data protection requirements.',
    },
    {
        id: 'data-retention',
        number: '05',
        title: 'How long we keep your information',
        paragraphs: [
            'We keep personal information only for as long as it is necessary for the purposes described in this policy, or for as long as we are legally required to retain it.',
        ],
        list: [
            'Order and invoice information may be retained for the periods required by applicable accounting and tax laws.',
            'Customer account information is generally kept while your account remains active.',
            'Customer support communications are retained for as long as needed to resolve your enquiry and maintain relevant records.',
            'Marketing information is kept until you unsubscribe or withdraw your consent, subject to any necessary suppression records.',
            'Personalization files and design instructions are retained only as long as needed to fulfil the order and meet any applicable legal or operational requirements.',
        ],
        footer: 'The exact retention period may vary depending on the type of information and the reason it was collected.',
    },
    {
        id: 'your-rights',
        number: '06',
        title: 'Your privacy rights',
        paragraphs: [
            'If you are located in the European Economic Area, you have rights under the GDPR regarding the personal information we hold about you.',
        ],
        list: [
            'Right of access: request a copy of the personal data we hold about you.',
            'Right to rectification: ask us to correct inaccurate or incomplete information.',
            'Right to erasure: request deletion of your personal data where the law allows it.',
            'Right to restriction: ask us to limit how we process your information in certain circumstances.',
            'Right to data portability: request your information in a commonly used, machine-readable format where applicable.',
            'Right to object: object to certain types of processing, including direct marketing.',
            'Right to withdraw consent: withdraw consent at any time where processing is based on consent.',
        ],
        footer: 'To exercise any of these rights, contact us using the details below. We may need to verify your identity before processing your request. You also have the right to lodge a complaint with your local data protection authority.',
    },
    {
        id: 'cookies',
        number: '07',
        title: 'Cookies and similar technologies',
        paragraphs: [
            'Our website may use cookies and similar technologies to provide essential store functionality and improve your browsing experience.',
        ],
        list: [
            'Essential cookies help the website work correctly, for example by maintaining your shopping cart or remembering your session.',
            'Preference cookies may remember choices you make, such as language or other settings.',
            'Analytics cookies help us understand how visitors use the website and where improvements may be needed.',
            'Marketing cookies may be used to measure campaigns or provide more relevant advertising.',
        ],
        footer: 'Non-essential cookies will only be used where required consent has been obtained. You can manage your cookie preferences through our cookie settings, where available, or through your browser settings.',
    },
    {
        id: 'data-security',
        number: '08',
        title: 'How we protect your information',
        paragraphs: [
            'We take reasonable technical and organizational measures designed to protect personal information against unauthorized access, loss, alteration or disclosure.',
            'These measures may include access restrictions, secure connections, appropriate service providers and safeguards for the systems used to operate our store.',
        ],
        footer: 'No method of transmitting or storing information online can be guaranteed to be completely secure. We continuously review our safeguards and take appropriate action when necessary.',
    },
    {
        id: 'international-transfers',
        number: '09',
        title: 'International data transfers',
        paragraphs: [
            'Some of our service providers may process information in countries outside the European Economic Area. Where personal data is transferred internationally, we take steps to ensure that appropriate safeguards are in place, as required by applicable data protection law.',
        ],
    },
    {
        id: 'policy-changes',
        number: '10',
        title: 'Changes to this privacy policy',
        paragraphs: [
            'We may update this Privacy Policy from time to time to reflect changes in our services, business practices or legal requirements.',
            'When we make changes, we will update the date shown at the top of this page. We encourage you to review this page periodically to stay informed about how we protect your information.',
        ],
    },
];

export const accountDemoOrders = [
    {
        id: 1,
        number: 'NW-104582',
        date: 'Nov 20, 2026',
        items: 3,
        total: 78.48,
        status: 'Processing',
    },
    {
        id: 2,
        number: 'NW-103117',
        date: 'Oct 2, 2026',
        items: 1,
        total: 119,
        status: 'Shipped',
    },
    {
        id: 3,
        number: 'NW-101940',
        date: 'Aug 14, 2026',
        items: 2,
        total: 138,
        status: 'Delivered',
    },
    {
        id: 4,
        number: 'NW-100288',
        date: 'Jun 5, 2026',
        items: 1,
        total: 29,
        status: 'Cancelled',
    },
];

export const accountDemoAddresses = [
    {
        id: 1,
        label: 'Home',
        firstName: 'Ana',
        lastName: 'Popescu',
        address: '12 Market Street, Apt. 4',
        city: 'Bucharest',
        postalCode: '010101',
        country: 'Romania',
        phone: '+40 700 000 000',
        isDefault: true,
    },
    {
        id: 2,
        label: 'Office',
        firstName: 'Ana',
        lastName: 'Popescu',
        address: '45 Business Avenue, Floor 3',
        city: 'Bucharest',
        postalCode: '020202',
        country: 'Romania',
        phone: '+40 700 000 000',
        isDefault: false,
    },
];

export const initialAccountProfile = {
    firstName: 'Ana',
    lastName: 'Popescu',
    email: 'ana@example.com',
    phone: '',
};

export const initialAccountAddress = {
    label: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Romania',
    phone: '',
};

export const accountNavigationItems = [
    { id: 'orders', label: 'Orders', icon: 'package' },
    { id: 'addresses', label: 'Addresses', icon: 'map-pin' },
    { id: 'profile', label: 'Profile & password', icon: 'user' },
];

export const accountOrderStatusStyles = {
    Processing: 'bg-amber-50 text-amber-800',
    Shipped: 'bg-blue-50 text-blue-800',
    Delivered: 'bg-green-50 text-green-800',
    Cancelled: 'bg-gray-100 text-gray-600',
};

export const accountInputClass =
    'w-full border border-brand/15 bg-white px-4 py-3 text-sm text-brand outline-none transition-colors focus:border-brand';

export const accountAddressFields = [
    {
        name: 'label',
        label: 'Address label',
        placeholder: 'e.g. Home, Office',
        required: true,
    },
    {
        name: 'firstName',
        label: 'First name',
        placeholder: 'First name',
        required: true,
    },
    {
        name: 'lastName',
        label: 'Last name',
        placeholder: 'Last name',
        required: true,
    },
    {
        name: 'address',
        label: 'Street address',
        placeholder: 'Street and number',
        required: true,
    },
    {
        name: 'city',
        label: 'City',
        placeholder: 'City',
        required: true,
    },
    {
        name: 'postalCode',
        label: 'Postal code',
        placeholder: 'Postal code',
        required: true,
    },
    {
        name: 'country',
        label: 'Country',
        placeholder: 'Country',
        required: true,
    },
    {
        name: 'phone',
        label: 'Phone',
        placeholder: 'Phone number',
        required: true,
    },
];

export const initialAccountPassword = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
};
