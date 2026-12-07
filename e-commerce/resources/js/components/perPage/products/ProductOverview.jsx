import PageHeader from '@/components/common/PageHeader';
import Icon from '@/components/UI/Icon';
import { currency } from '@/lib/data';
import ColorSelector from './ColorSelector';
import ProductPurchaseControls from './ProductPurchaseControls';
import Rating from './Rating';
import SizeSelector from './SizeSelector';

export default function ProductOverview({ productPage }) {
    const {
        cartMessage,
        discount,
        handleAddToCart,
        handleAddToWishlist,
        oldPrice,
        product,
        productColors,
        productSizes,
        quantity,
        selectedColor,
        selectedSize,
        setQuantity,
        setSelectedColor,
        setSelectedSize,
        wishlistMessage,
    } = productPage;

    return (
        <div className="lg:pt-4">
            <PageHeader
                as="div"
                className="mt-3"
                eyebrow={`${product.category}${product.subcategory ? ` · ${product.subcategory}` : ''}`}
                eyebrowClassName="text-xs font-medium tracking-[0.18em] text-brand-muted uppercase"
                title={product.name}
                titleClassName="mt-3 font-display text-3xl leading-tight text-brand sm:text-4xl lg:text-5xl"
            />

            <div className="mt-4">
                <Rating
                    rating={product.rating || 0}
                    reviews={product.reviews || 0}
                />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="font-display text-3xl text-brand">
                    {currency}
                    {Number(product.price).toFixed(2)}
                </span>

                {oldPrice && (
                    <>
                        <span className="text-lg text-brand-muted line-through">
                            {currency}
                            {Number(oldPrice).toFixed(2)}
                        </span>

                        {discount && (
                            <span className="bg-brand px-2.5 py-1 text-xs font-medium text-white">
                                -{discount}%
                            </span>
                        )}
                    </>
                )}
            </div>

            <p className="mt-6 text-sm leading-8 text-brand-muted">
                {product.description}
            </p>

            <a
                href="#productCustomizer"
                className="mt-7 flex items-center gap-4 border border-brand/10 bg-white p-4 transition-colors hover:border-brand/30"
            >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <Icon name="edit" size={19} />
                </span>

                <span className="min-w-0">
                    <span className="block text-sm font-medium text-brand">
                        Personalize this product
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-brand-muted">
                        Add your own text or image before adding it to your
                        cart.
                    </span>
                </span>

                <Icon
                    name="bag"
                    size={18}
                    className="ml-auto shrink-0 text-brand-muted"
                />
            </a>

            <div className="mt-8 space-y-7">
                <ColorSelector
                    colors={productColors}
                    selectedColor={selectedColor}
                    onChange={setSelectedColor}
                />

                <SizeSelector
                    sizes={productSizes}
                    selectedSize={selectedSize}
                    onChange={setSelectedSize}
                />
            </div>

            <ProductPurchaseControls
                product={product}
                quantity={quantity}
                setQuantity={setQuantity}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                cartMessage={cartMessage}
                wishlistMessage={wishlistMessage}
            />

            <div className="mt-8 space-y-4 border-y border-brand/10 py-5">
                <div className="flex items-center gap-3 text-sm text-brand-muted">
                    <Icon name="check" size={17} />
                    {product.inStock === false
                        ? 'Currently unavailable'
                        : 'In stock, ships within 24 hours'}
                </div>

                <div className="flex items-center gap-3 text-sm text-brand-muted">
                    <Icon name="truck" size={17} />
                    Free shipping on orders over €100
                </div>

                <div className="flex items-center gap-3 text-sm text-brand-muted">
                    <Icon name="refresh" size={17} />
                    Returns according to our returns policy
                </div>
            </div>

            <dl className="mt-6 grid grid-cols-3 gap-y-4 text-xs">
                <dt className="text-brand-muted">SKU</dt>
                <dd className="col-span-2 text-brand">
                    {product.sku || 'Not specified'}
                </dd>

                <dt className="text-brand-muted">Category</dt>
                <dd className="col-span-2 text-brand">{product.category}</dd>

                <dt className="text-brand-muted">Material</dt>
                <dd className="col-span-2 text-brand">
                    {product.material || 'Not specified'}
                </dd>
            </dl>
        </div>
    );
}
