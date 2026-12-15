import Icon from '@/components/UI/Icon';
import PanelHeader from '@/components/common/admin/PanelHeader';
import StatusBadge from '@/components/common/admin/StatusBadge';
import { PAYMENT_PROVIDERS } from '@/lib/adminData.jsx';
import { adminColorClasses } from '@/lib/adminStyles';

export default function PaymentSettings() {
    return (
        <section
            id="paymentsSettings"
            role="tabpanel"
            aria-labelledby="paymentsSettingsTab"
            tabIndex="0"
        >
            <form
                className="min-w-0 border border-brand/10 bg-white text-brand"
                action="/admin/settings"
                method="post"
            >
                <PanelHeader
                    title="Payment methods"
                    subtitle="Methods offered at checkout"
                    id="paymentMethodsTitle"
                />

                <ul className="divide-y divide-y-0 divide-brand/10 overflow-hidden border border-0 border-brand/10">
                    {PAYMENT_PROVIDERS.map((provider, index) => (
                        <li
                            className="flex items-center gap-4 px-4 py-3 py-4"
                            key={provider.name}
                        >
                            <span
                                className={`inline-flex shrink-0 p-2 ${adminColorClasses(provider.color)}`}
                            >
                                <Icon name={provider.icon} size={18} />
                            </span>
                            <div className="min-w-0 grow">
                                <p className="mb-0 font-semibold">
                                    {provider.name}
                                </p>
                                <p className="mb-0 text-sm text-brand-muted">
                                    {provider.description}
                                </p>
                            </div>
                            <span className="hidden min-[576px]:inline">
                                <StatusBadge status={provider.status} />
                            </span>
                            <div className="mb-0 flex items-center gap-2">
                                <input
                                    className="h-4 w-4 accent-brand"
                                    type="checkbox"
                                    role="switch"
                                    id={`paymentProvider${index + 1}`}
                                    name="providers[]"
                                    value={provider.name.toLowerCase()}
                                    defaultChecked={provider.enabled}
                                />
                                <label
                                    className="sr-only text-sm text-brand"
                                    htmlFor={`paymentProvider${index + 1}`}
                                >
                                    Enable {provider.name}
                                </label>
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="border-t border-brand/10 bg-transparent px-4 py-3 py-4 text-right">
                    <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-5 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                        Save changes
                    </button>
                </div>
            </form>
        </section>
    );
}
