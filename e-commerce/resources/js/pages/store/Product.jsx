import Breadcrumb from '@/components/common/Breadcrumb';
import Personalization from '@/components/perPage/products/Personalization';
import ProductGallery from '@/components/perPage/products/ProductGallery';
import ProductOverview from '@/components/perPage/products/ProductOverview';
import ProductTabs from '@/components/perPage/products/ProductTabs';
import RelatedProducts from '@/components/perPage/products/RelatedProducts';
import useProductPage from '@/components/perPage/products/useProductPage';
import StoreLayout from '@/layouts/StoreLayout';
import { productBreadcrumbItems } from '@/lib/data';

export default function Product(props) {
    const productPage = useProductPage(props);
    const { images, personalizationFile, personalizationText, product } =
        productPage;

    return (
        <StoreLayout activePage="shop">
            <main className="bg-brand-background">
                <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
                    <Breadcrumb
                        items={[
                            ...productBreadcrumbItems,
                            { label: product.category, href: '/shop' },
                            { label: product.name },
                        ]}
                        className="mb-8"
                        listClassName="flex flex-wrap items-center text-sm text-brand-muted"
                    />

                    <div className="grid gap-9 lg:grid-cols-2 lg:gap-16">
                        <ProductGallery
                            images={images}
                            productName={product.name}
                        />
                        <ProductOverview productPage={productPage} />
                    </div>

                    <Personalization
                        value={personalizationText}
                        onChange={productPage.setPersonalizationText}
                        file={personalizationFile}
                        onFileChange={productPage.setPersonalizationFile}
                    />

                    <ProductTabs product={product} />
                    <RelatedProducts currentProduct={product} />
                </div>
            </main>
        </StoreLayout>
    );
}
