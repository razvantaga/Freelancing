import { usePage } from '@inertiajs/react';
import { useState } from 'react';

import { demoProduct, products } from '@/lib/data';

export default function useProductPage({
    product: productProp,
    slug: slugProp,
    onAddToCart,
    onAddToWishlist,
}) {
    const page = usePage();
    const slug = slugProp || page.props.slug;

    const product =
        productProp ||
        products.find(
            (item) => item.slug === slug || String(item.id) === String(slug),
        ) ||
        demoProduct;

    const images = product.images?.length
        ? product.images
        : product.image
          ? [{ src: product.image, alt: product.name }]
          : demoProduct.images;

    const productColors = product.colors?.length
        ? product.colors
        : demoProduct.colors;

    const productSizes = product.sizes?.length
        ? product.sizes.map((size) =>
              typeof size === 'string'
                  ? { value: size, available: true }
                  : size,
          )
        : demoProduct.sizes;

    const firstAvailableSize = productSizes.find(
        (size) => size.available,
    )?.value;

    const [selectedColor, setSelectedColor] = useState(productColors[0]);
    const [selectedSize, setSelectedSize] = useState(firstAvailableSize || '');
    const [quantity, setQuantity] = useState(1);
    const [personalizationText, setPersonalizationText] = useState('');
    const [personalizationFile, setPersonalizationFile] = useState(null);
    const [cartMessage, setCartMessage] = useState('');
    const [wishlistMessage, setWishlistMessage] = useState('');

    const oldPrice = product.oldPrice ?? product.compareAtPrice;
    const discount = oldPrice
        ? Math.round(
              ((Number(oldPrice) - Number(product.price)) / Number(oldPrice)) *
                  100,
          )
        : null;

    const handleAddToCart = () => {
        if (!selectedSize && productSizes.length > 0) {
            setCartMessage('Please select a size before adding this product.');
            return;
        }

        const cartItem = {
            productId: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            quantity,
            color: selectedColor?.value || null,
            size: selectedSize || null,
            personalization: {
                text: personalizationText,
                file: personalizationFile,
            },
        };

        if (onAddToCart) {
            onAddToCart(cartItem);
            setCartMessage('Product added to your cart.');
        } else {
            setCartMessage(
                'Your selection is ready. Cart integration will be connected in a later step.',
            );
        }
    };

    const handleAddToWishlist = () => {
        if (onAddToWishlist) {
            onAddToWishlist(product);
            setWishlistMessage('Added to your wishlist.');
        } else {
            setWishlistMessage(
                'Wishlist integration will be connected in a later step.',
            );
        }
    };

    return {
        cartMessage,
        discount,
        handleAddToCart,
        handleAddToWishlist,
        images,
        oldPrice,
        personalizationFile,
        personalizationText,
        product,
        productColors,
        productSizes,
        quantity,
        selectedColor,
        selectedSize,
        setPersonalizationFile,
        setPersonalizationText,
        setQuantity,
        setSelectedColor,
        setSelectedSize,
        wishlistMessage,
    };
}
