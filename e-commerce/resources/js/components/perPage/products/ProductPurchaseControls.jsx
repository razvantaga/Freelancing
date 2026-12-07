import FormField from '@/components/common/FormField';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import Input from '@/components/UI/Input';
import PrimaryButton from '@/components/UI/PrimaryButton';

export default function ProductPurchaseControls({
    product,
    quantity,
    setQuantity,
    onAddToCart,
    onAddToWishlist,
    cartMessage,
    wishlistMessage,
}) {
    return (
        <>
            <div className="mt-8 flex gap-3">
                <FormField
                    id="productQty"
                    label="Quantity"
                    labelClassName="sr-only"
                />

                <div className="flex items-center border border-brand/20">
                    <Button
                        type="button"
                        onClick={() =>
                            setQuantity((current) => Math.max(1, current - 1))
                        }
                        aria-label="Decrease quantity"
                        className="px-3 py-3 text-brand hover:bg-brand-light"
                    >
                        −
                    </Button>

                    <Input
                        id="productQty"
                        type="number"
                        min="1"
                        max="10"
                        value={quantity}
                        onChange={(event) => {
                            const value = Number(event.target.value);

                            setQuantity(Math.min(10, Math.max(1, value || 1)));
                        }}
                        className="w-10 appearance-none bg-transparent text-center text-sm text-brand outline-none"
                    />

                    <Button
                        type="button"
                        onClick={() =>
                            setQuantity((current) => Math.min(10, current + 1))
                        }
                        aria-label="Increase quantity"
                        className="px-3 py-3 text-brand hover:bg-brand-light"
                    >
                        +
                    </Button>
                </div>

                <PrimaryButton
                    onClick={onAddToCart}
                    disabled={product.inStock === false}
                    variant="action"
                    icon={<Icon name="bag" size={18} />}
                >
                    {product.inStock === false ? 'Out of stock' : 'Add to cart'}
                </PrimaryButton>

                <Button
                    type="button"
                    onClick={onAddToWishlist}
                    aria-label="Add to wishlist"
                    className="flex items-center justify-center border border-brand/20 px-4 text-brand transition-colors hover:bg-brand-light"
                >
                    <Icon name="heart" size={20} />
                </Button>
            </div>

            {cartMessage && (
                <p role="status" className="mt-3 text-sm text-brand-muted">
                    {cartMessage}
                </p>
            )}

            {wishlistMessage && (
                <p role="status" className="mt-2 text-sm text-brand-muted">
                    {wishlistMessage}
                </p>
            )}
        </>
    );
}
