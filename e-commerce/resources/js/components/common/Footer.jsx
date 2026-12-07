import { Link } from '@inertiajs/react';

const shopLinks = [
    { label: 'All products', href: '/shop' },
    { label: 'Personalized gifts', href: '/category/gifts' },
    { label: 'Clothing', href: '/category/clothing' },
    { label: 'Accessories', href: '/category/accessories' },
];

const informationLinks = [
    { label: 'Our story', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Journal', href: '/blogs' },
    { label: 'FAQ', href: '/faq' },
];

const policyLinks = [
    { label: 'Shipping & returns', href: '/faq' },
    { label: 'Privacy policy', href: '/privacy-policy' },
    { label: 'Terms & conditions', href: '/terms' },
];

const socialLinks = [
    {
        label: 'Instagram',
        href: 'https://instagram.com',
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
            >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="0.8" fill="currentColor" />
            </svg>
        ),
    },
    {
        label: 'Facebook',
        href: 'https://facebook.com',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
            </svg>
        ),
    },
];

function FooterLink({ href, children }) {
    return (
        <li>
            <Link
                href={href}
                className="inline-block text-sm text-white/60 transition-colors duration-200 hover:text-white"
            >
                {children}
            </Link>
        </li>
    );
}

function SocialLink({ href, label, icon }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all duration-200 hover:border-white hover:text-white"
        >
            <span className="h-[18px] w-[18px]">{icon}</span>
        </a>
    );
}

export default function Footer({
    storeName = 'Personalized Shop',
    description = 'Thoughtful details make meaningful gifts. Create something personal, made just for you.',
}) {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-brand text-white">
            <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-8 md:px-8 md:pt-20 lg:px-12">
                {/* Main footer content */}
                <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
                    {/* Brand section */}
                    <div className="lg:col-span-4">
                        <Link
                            href="/"
                            className="inline-block font-display text-3xl tracking-tight text-white md:text-4xl"
                        >
                            {storeName}
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
                            {description}
                        </p>

                        <div className="mt-7 flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <SocialLink key={social.label} {...social} />
                            ))}
                        </div>
                    </div>

                    {/* Shop links */}
                    <div className="lg:col-span-2 lg:col-start-6">
                        <h3 className="mb-5 text-xs font-semibold tracking-[0.16em] text-white">
                            SHOP
                        </h3>

                        <ul className="space-y-4">
                            {shopLinks.map((link) => (
                                <FooterLink key={link.label} href={link.href}>
                                    {link.label}
                                </FooterLink>
                            ))}
                        </ul>
                    </div>

                    {/* Information links */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-5 text-xs font-semibold tracking-[0.16em] text-white">
                            INFORMATION
                        </h3>

                        <ul className="space-y-4">
                            {informationLinks.map((link) => (
                                <FooterLink key={link.label} href={link.href}>
                                    {link.label}
                                </FooterLink>
                            ))}
                        </ul>
                    </div>

                    {/* Policies */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-5 text-xs font-semibold tracking-[0.16em] text-white">
                            POLICIES
                        </h3>

                        <ul className="space-y-4">
                            {policyLinks.map((link) => (
                                <FooterLink key={link.label} href={link.href}>
                                    {link.label}
                                </FooterLink>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom footer */}
                <div className="flex flex-col gap-6 pt-8 md:flex-row md:items-center md:justify-between">
                    <p className="text-xs text-white/50">
                        © {currentYear} {storeName}. All rights reserved.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-white/50">
                        <span>Secure payments</span>

                        <span className="h-1 w-1 rounded-full bg-white/30" />

                        <span>Made with care</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
