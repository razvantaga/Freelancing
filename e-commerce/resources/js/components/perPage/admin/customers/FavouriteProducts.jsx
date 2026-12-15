import PanelHeader from '@/components/common/admin/PanelHeader';
import ProgressBar from '@/components/common/admin/ProgressBar';
import { FAVOURITES } from '@/lib/adminData.jsx';

export default function FavouriteProducts() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="favouriteProductsTitle"
        >
            <PanelHeader
                title="Favourite products"
                subtitle="Most ordered by this customer"
                id="favouriteProductsTitle"
            />

            <div className="p-6">
                <ul className="mb-0 grid list-none gap-4 p-0">
                    {FAVOURITES.map((product) => (
                        <li key={product.name}>
                            <div className="mb-1 flex justify-between text-sm">
                                <span className="font-semibold">
                                    {product.name}
                                </span>
                                <span className="text-brand-muted">
                                    {product.orders} orders
                                </span>
                            </div>
                            <ProgressBar
                                value={product.share}
                                color={product.color}
                                label={product.name + ' order share'}
                                className="h-1.5! [&>div]:opacity-70"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
