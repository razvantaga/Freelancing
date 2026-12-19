import Footer from '@/components/common/Footer';
import Header from '@/components/common/Header';
import { categories as defaultCategories } from '@/lib/data';

export default function StoreLayout({
    children,
    activePage = 'home',
    categories = defaultCategories,
    wishlistCount = 0,
    cartCount = 0,
    storeName,
    footerDescription,
    className = '',
}) {
    return (
        <div className={className}>
            <Header
                storeName={storeName}
                activePage={activePage}
                // categories={categories}
                wishlistCount={wishlistCount}
                cartCount={cartCount}
            />
            {children}
            <Footer storeName={storeName} description={footerDescription} />
        </div>
    );
}
