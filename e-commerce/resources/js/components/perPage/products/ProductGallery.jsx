import { useState } from 'react';

import Button from '@/components/UI/Button';

export default function ProductGallery({ images, productName }) {
    const [activeImage, setActiveImage] = useState(0);
    const currentImage = images[activeImage] || images[0];

    return (
        <div>
            <div className="relative aspect-[4/5] overflow-hidden bg-brand-light">
                <img
                    src={currentImage.src}
                    alt={currentImage.alt || productName}
                    className="h-full w-full object-cover"
                />

                <span className="absolute top-4 left-4 bg-white px-3 py-2 text-[10px] font-medium tracking-widest text-brand uppercase">
                    Product details
                </span>

                {images.length > 1 && (
                    <>
                        <Button
                            type="button"
                            onClick={() =>
                                setActiveImage((current) =>
                                    current === 0
                                        ? images.length - 1
                                        : current - 1,
                                )
                            }
                            aria-label="Previous image"
                            className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand shadow-sm transition hover:bg-white"
                        >
                            ‹
                        </Button>

                        <Button
                            type="button"
                            onClick={() =>
                                setActiveImage(
                                    (current) => (current + 1) % images.length,
                                )
                            }
                            aria-label="Next image"
                            className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand shadow-sm transition hover:bg-white"
                        >
                            ›
                        </Button>
                    </>
                )}
            </div>

            <div className="mt-3 grid grid-cols-4 gap-3">
                {images.map((image, index) => (
                    <Button
                        key={`${image.src}-${index}`}
                        type="button"
                        onClick={() => setActiveImage(index)}
                        aria-label={`Show image ${index + 1}`}
                        aria-pressed={activeImage === index}
                        className={`aspect-square overflow-hidden border-2 transition ${
                            activeImage === index
                                ? 'border-brand'
                                : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                    >
                        <img
                            src={image.src}
                            alt={image.alt || `${productName} ${index + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                        />
                    </Button>
                ))}
            </div>
        </div>
    );
}
