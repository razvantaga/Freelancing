import { Link } from '@inertiajs/react';
import { useState } from 'react';

import Button from '@/components/UI/Button';

function Icon({ name, size = 21 }) {
    const icons = {
        menu: (
            <>
                <path d="M3 8h18" />
                <path d="M3 16h18" />
            </>
        ),
        close: (
            <>
                <path d="m18 6-12 12" />
                <path d="m6 6 12 12" />
            </>
        ),
        search: (
            <>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
            </>
        ),
        user: (
            <>
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21a7 7 0 0 1 14 0" />
            </>
        ),
        heart: (
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
        ),
        bag: (
            <>
                <path d="M5 8h14l1 13H4L5 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </>
        ),
        chevron: <path d="m6 9 6 6 6-6" />,
        arrowRight: (
            <>
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
            </>
        ),
    };

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="shrink-0"
        >
            {icons[name]}
        </svg>
    );
}

export default function Header({
    storeName = 'Personalized Shop',
    activePage = 'home',
    categories = [],
    wishlistCount = 0,
    cartCount = 0,
}) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isShopOpen, setIsShopOpen] = useState(false);

    const navItems = [
        { label: 'Home', href: '/', key: 'home' },
        { label: 'Our story', href: '/about', key: 'about' },
        { label: 'Journal', href: '/blogs', key: 'blog' },
        { label: 'Contact', href: '/contact', key: 'contact' },
    ];

    const isActive = (page) => activePage === page;

    const closeMenus = () => {
        setIsMenuOpen(false);
        setIsShopOpen(false);
    };

    const iconButtonClass =
        'relative flex items-center justify-center text-brand transition-opacity hover:opacity-60';

    const navLinkClass = (active) =>
        `text-[12px] uppercase tracking-[0.12em] no-underline transition-colors ${
            active
                ? 'font-semibold text-brand'
                : 'text-brand/70 hover:text-brand'
        }`;

    return (
        <header className="sticky top-0 z-50 border-b border-brand/10 bg-brand-background">
            <nav
                className="mx-auto max-w-[1440px] px-5 lg:px-10"
                aria-label="Main navigation"
            >
                {/* Main header row */}
                <div className="flex h-[76px] items-center justify-between md:h-[88px]">
                    {/* Left actions */}
                    <div className="flex flex-1 items-center gap-5">
                        <Button
                            type="button"
                            onClick={() => {
                                setIsMenuOpen(!isMenuOpen);
                                setIsShopOpen(false);
                            }}
                            className={`${iconButtonClass} lg:hidden`}
                            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isMenuOpen}
                        >
                            <Icon
                                name={isMenuOpen ? 'close' : 'menu'}
                                size={23}
                            />
                        </Button>

                        <Link
                            href="/search"
                            className={`${iconButtonClass} hidden lg:flex`}
                            aria-label="Search products"
                        >
                            <Icon name="search" size={21} />
                        </Link>
                    </div>

                    {/* Centered logo */}
                    <Link
                        href="/"
                        onClick={closeMenus}
                        className="text-center font-display text-xl tracking-tight text-brand no-underline sm:text-2xl md:text-3xl"
                    >
                        {storeName}
                    </Link>

                    {/* Right actions */}
                    <div className="flex flex-1 items-center justify-end gap-3 sm:gap-5">
                        {/* Mobile search */}
                        <Link
                            href="/search"
                            className={`${iconButtonClass} lg:hidden`}
                            aria-label="Search products"
                        >
                            <Icon name="search" size={21} />
                        </Link>

                        {/* Account */}
                        <Link
                            href="/account"
                            className={`${iconButtonClass} hidden sm:flex`}
                            aria-label="My account"
                        >
                            <Icon name="user" size={21} />
                        </Link>

                        {/* Wishlist */}
                        <Link
                            href="/wishlist"
                            className={`${iconButtonClass} hidden sm:flex`}
                            aria-label={`Wishlist, ${wishlistCount} items`}
                        >
                            <Icon name="heart" size={21} />

                            {wishlistCount > 0 && (
                                <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[9px] text-white">
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>

                        {/* Shopping cart */}
                        <Link
                            href="/cart"
                            className={iconButtonClass}
                            aria-label={`Shopping cart, ${cartCount} items`}
                        >
                            <Icon name="bag" size={21} />

                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[9px] text-white">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>

                {/* Desktop navigation */}
                <div className="hidden border-t border-brand/10 lg:block">
                    <ul className="flex h-12 list-none items-center justify-center gap-10 p-0">
                        {/* Home */}
                        <li>
                            <Link
                                href="/"
                                onClick={closeMenus}
                                aria-current={
                                    isActive('home') ? 'page' : undefined
                                }
                                className={navLinkClass(isActive('home'))}
                            >
                                Home
                            </Link>
                        </li>

                        {/* Shop dropdown */}
                        <li className="relative">
                            <Button
                                type="button"
                                onClick={() => setIsShopOpen(!isShopOpen)}
                                className={`${navLinkClass(false)} flex items-center gap-2`}
                                aria-expanded={isShopOpen}
                            >
                                Shop
                                <Icon name="chevron" size={13} />
                            </Button>

                            {isShopOpen && (
                                <div className="absolute top-full left-1/2 z-50 mt-3 w-[600px] -translate-x-1/2 border border-brand/10 bg-white p-8 shadow-xl">
                                    <div className="grid grid-cols-2 gap-10">
                                        <div>
                                            <h3 className="mb-5 text-xs font-semibold tracking-[0.15em] text-brand uppercase">
                                                Categories
                                            </h3>

                                            <ul className="space-y-4">
                                                <li>
                                                    <Link
                                                        href="/shop"
                                                        onClick={closeMenus}
                                                        className="text-sm text-brand-muted no-underline transition-colors hover:text-brand"
                                                    >
                                                        Shop all
                                                    </Link>
                                                </li>

                                                {categories.map((category) => (
                                                    <li
                                                        key={
                                                            category.id ??
                                                            category.url
                                                        }
                                                    >
                                                        <Link
                                                            href={category.url}
                                                            onClick={closeMenus}
                                                            className="text-sm text-brand-muted no-underline transition-colors hover:text-brand"
                                                        >
                                                            {category.name}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="flex flex-col justify-between border-l border-brand/10 pl-8">
                                            <div>
                                                <h3 className="mb-5 text-xs font-semibold tracking-[0.15em] text-brand uppercase">
                                                    Discover
                                                </h3>

                                                <ul className="space-y-4">
                                                    <li>
                                                        <Link
                                                            href="/shop"
                                                            onClick={closeMenus}
                                                            className="text-sm text-brand-muted no-underline hover:text-brand"
                                                        >
                                                            New arrivals
                                                        </Link>
                                                    </li>

                                                    <li>
                                                        <Link
                                                            href="/shop"
                                                            onClick={closeMenus}
                                                            className="text-sm text-brand-muted no-underline hover:text-brand"
                                                        >
                                                            Bestsellers
                                                        </Link>
                                                    </li>

                                                    <li>
                                                        <Link
                                                            href="/shop"
                                                            onClick={closeMenus}
                                                            className="text-sm text-brand-muted no-underline hover:text-brand"
                                                        >
                                                            Personalized gifts
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </div>

                                            <Link
                                                href="/shop"
                                                onClick={closeMenus}
                                                className="mt-8 inline-flex items-center gap-2 border-b border-brand pb-2 text-xs tracking-[0.12em] text-brand uppercase no-underline hover:opacity-60"
                                            >
                                                Explore the collection
                                                <Icon
                                                    name="arrowRight"
                                                    size={15}
                                                />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </li>

                        {/* Other navigation links */}
                        {navItems.slice(1).map((item) => (
                            <li key={item.key}>
                                <Link
                                    href={item.href}
                                    onClick={closeMenus}
                                    aria-current={
                                        isActive(item.key) ? 'page' : undefined
                                    }
                                    className={navLinkClass(isActive(item.key))}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Mobile navigation */}
                {isMenuOpen && (
                    <div className="border-t border-brand/10 bg-brand-background py-6 lg:hidden">
                        <ul className="list-none space-y-5 p-0">
                            <li>
                                <Link
                                    href="/"
                                    onClick={closeMenus}
                                    className={navLinkClass(isActive('home'))}
                                >
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Button
                                    type="button"
                                    onClick={() => setIsShopOpen(!isShopOpen)}
                                    className="flex w-full items-center justify-between text-xs tracking-[0.12em] text-brand uppercase"
                                    aria-expanded={isShopOpen}
                                >
                                    Shop
                                    <Icon name="chevron" size={15} />
                                </Button>

                                {isShopOpen && (
                                    <ul className="mt-4 list-none space-y-4 border-l border-brand/20 pl-4">
                                        <li>
                                            <Link
                                                href="/shop"
                                                onClick={closeMenus}
                                                className="text-sm text-brand-muted no-underline"
                                            >
                                                Shop all
                                            </Link>
                                        </li>

                                        {categories.map((category) => (
                                            <li
                                                key={
                                                    category.id ?? category.url
                                                }
                                            >
                                                <Link
                                                    href={category.url}
                                                    onClick={closeMenus}
                                                    className="text-sm text-brand-muted no-underline"
                                                >
                                                    {category.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>

                            {navItems.slice(1).map((item) => (
                                <li key={item.key}>
                                    <Link
                                        href={item.href}
                                        onClick={closeMenus}
                                        className={navLinkClass(
                                            isActive(item.key),
                                        )}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </nav>
        </header>
    );
}
