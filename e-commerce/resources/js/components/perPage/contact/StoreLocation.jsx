import Icon from '@/components/UI/Icon';

export default function StoreLocation() {
    return (
        <section aria-label="Store location" className="mt-16 lg:mt-24">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="mb-2 text-[10px] tracking-[0.18em] text-brand-muted uppercase">
                        Find us
                    </p>

                    <h2 className="font-display text-2xl text-brand sm:text-3xl">
                        Come visit our store
                    </h2>
                </div>

                <p className="text-sm text-brand-muted">
                    12 Market Street, Bucharest, Romania
                </p>
            </div>

            <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-brand-light sm:min-h-[380px]">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,#827d70_49%,#827d70_50%,transparent_51%)] bg-[length:90px_90px]" />
                    <div className="absolute inset-0 bg-[linear-gradient(-45deg,transparent_48%,#827d70_49%,#827d70_50%,transparent_51%)] bg-[length:120px_120px]" />
                </div>

                <div className="relative flex flex-col items-center text-center">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg">
                        <Icon name="map-pin" size={26} />
                    </div>

                    <h3 className="font-display text-2xl text-brand">
                        Northwind Store
                    </h3>

                    <p className="mt-2 text-sm text-brand-muted">
                        12 Market Street, Bucharest
                    </p>

                    <span className="mt-5 text-[10px] tracking-[0.16em] text-brand-muted uppercase">
                        Store location preview
                    </span>
                </div>
            </div>
        </section>
    );
}
