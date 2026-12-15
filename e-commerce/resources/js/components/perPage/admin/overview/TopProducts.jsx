import PanelHeader from "@/components/common/admin/PanelHeader";
import ProgressBar from "@/components/common/admin/ProgressBar";
import { PRODUCTS, TOP_SHARE } from "@/lib/adminData";

export default function TopProducts() {
    return (
        <section
            className="h-full border border-brand/10 bg-white text-brand"
            aria-labelledby="topProductsTitle"
        >
            <PanelHeader
                title="Top products"
                subtitle="By units sold this month"
                id="topProductsTitle"
            >
                <a
                    href="/admin/products"
                    className="inline-flex items-center border-b border-brand pb-1 text-xs font-medium text-brand no-underline transition-colors hover:text-brand-muted"
                >
                    See all
                </a>
            </PanelHeader>

            <div className="p-6">
                <ol className="mb-0 grid list-none gap-4 p-0">
                    {PRODUCTS.slice(0, 5).map((product, index) => (
                        <li key={product.sku}>
                            <div className="mb-2 flex items-center gap-4">
                                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs text-white">
                                    {index + 1}
                                </span>
                                <div className="min-w-0 grow">
                                    <p className="mb-0 truncate text-sm font-medium">
                                        {product.name}
                                    </p>
                                    <p className="mb-0 text-xs text-brand-muted">
                                        {product.sold} sold · ${product.revenue}
                                    </p>
                                </div>
                            </div>
                            <div className="ps-11 opacity-60">
                                <ProgressBar
                                    value={TOP_SHARE[index]}
                                    color={product.color}
                                    label={
                                        product.name + ' share of top seller'
                                    }
                                    className="h-1!"
                                />
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}