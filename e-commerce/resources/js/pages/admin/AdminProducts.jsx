import CardList from '@/components/common/admin/CardsLIst';
import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import ProductModal from '@/components/perPage/admin/products/ProductModal';
import ProductsHeader from '@/components/perPage/admin/products/ProductsHeader';
import ProductsTable from '@/components/perPage/admin/products/ProductsTable';
import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function AdminProducts({
    products,
    stats = [],
    categories = [],
    collections = [],
    editingProduct = null,
}) {
    // product is the table row, null in add mode.
    const [productModal, setProductModal] = useState({
        isOpen: false,
        product: null,
    });
    const [loadingProductId, setLoadingProductId] = useState(null);

    useEffect(() => {
        document.title = 'Products | Northwind Admin';
    }, []);

    const openProductModal = (product = null) => {
        setProductModal({ isOpen: true, product });

        if (!product) {
            return;
        }

        // Fetch only the full data of this product, keeping the URL unchanged.
        setLoadingProductId(product.id);
        router.reload({
            only: ['editingProduct'],
            data: { edit: product.id },
            preserveUrl: true,

            onSuccess: (page) => {
                console.log('Full Inertia props:', page.props);
                console.log('Editing product:', page.props.editingProduct);
            },

            onError: (errors) => {
                console.error('Inertia errors:', errors);
            },

            onFinish: (visit) => {
                // A newer reload replaced this one and clears the loading state itself.
                if (visit.interrupted) {
                    return;
                }

                setLoadingProductId((current) =>
                    current === product.id ? null : current,
                );
            },
        });
    };

    const closeProductModal = () => {
        setProductModal({ isOpen: false, product: null });
        setLoadingProductId(null);
    };

    // Ignore details left over from a previously opened product.
    const productDetails =
        productModal.product && editingProduct?.id === productModal.product.id
            ? editingProduct
            : null;

    return (
        <>
            <a
                className="sr-only absolute top-0 left-0 z-30 m-2 inline-flex items-center bg-brand px-4 py-2 text-xs font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
                href="#dashboard-content"
            >
                Skip to content
            </a>

            <div
                className="flex min-h-screen overflow-x-clip"
                data-dashboard=""
            >
                <Sidebar activeNav="products" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <ProductsHeader
                            onAddProduct={() => openProductModal()}
                        />
                        <CardList cardsList={stats} />
                        <ProductsTable
                            products={products}
                            onEditProduct={openProductModal}
                        />
                    </main>

                    <Footer />
                </div>
            </div>

            <ProductModal
                key={(productModal.product?.id ?? 'new') + (productDetails ? '-loaded' : '')}
                isOpen={productModal.isOpen}
                product={productModal.product}
                details={productDetails}
                isLoading={
                    loadingProductId !== null &&
                    loadingProductId === productModal.product?.id
                }
                categories={categories}
                collections={collections}
                onClose={closeProductModal}
            />
        </>
    );
}
