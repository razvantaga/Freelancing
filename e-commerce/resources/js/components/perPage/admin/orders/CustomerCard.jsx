import Avatar from "@/components/common/admin/Avatar";
import PanelHeader from "@/components/common/admin/PanelHeader";
import StatusBadge from "@/components/common/admin/StatusBadge";
import Icon from "@/components/UI/Icon";

export default function CustomerCard() {
    return (
        <section
            className="min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="orderCustomerTitle"
        >
            <PanelHeader title="Customer" id="orderCustomerTitle">
                <a
                    href="/admin/customer-detail"
                    className="inline-flex items-center justify-center gap-2 border border-0 bg-transparent px-0 px-3 py-1.5 text-xs font-medium text-brand no-underline underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                    View profile
                </a>
            </PanelHeader>

            <div className="p-6">
                <div className="mb-4 flex items-center gap-4">
                    <Avatar name="Maria Ionescu" color="primary" size="lg" />
                    <div>
                        <p className="mb-0 font-semibold">Maria Ionescu</p>
                        <p className="mb-1 text-sm text-brand-muted">
                            18 orders · $1,284.50 spent
                        </p>
                        <StatusBadge status="VIP" />
                    </div>
                </div>

                <ul className="mb-6 grid list-none gap-2 p-0 text-sm">
                    <li className="flex items-center gap-2">
                        <Icon
                            name="mail"
                            size={16}
                            className="text-brand-muted"
                        />{' '}
                        <a
                            href="mailto:maria.ionescu@example.com"
                            className="break-all"
                        >
                            maria.ionescu@example.com
                        </a>
                    </li>
                    <li className="flex items-center gap-2">
                        <Icon
                            name="phone"
                            size={16}
                            className="text-brand-muted"
                        />{' '}
                        +40 721 000 111
                    </li>
                </ul>

                <h3 className="text-sm font-semibold">Shipping address</h3>
                <address className="mb-6 text-sm text-brand-muted">
                    Maria Ionescu
                    <br />
                    Str. Exemplu 12, Ap. 4<br />
                    010101 Bucharest, Romania
                </address>

                <h3 className="text-sm font-semibold">Delivery</h3>
                <p className="mb-0 flex items-center gap-2 text-sm text-brand-muted">
                    <Icon name="truck" size={16} /> Express courier · 1–2
                    business days
                </p>
            </div>
        </section>
    );
}