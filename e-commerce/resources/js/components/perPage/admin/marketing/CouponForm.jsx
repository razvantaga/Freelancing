import PanelHeader from '@/components/common/admin/PanelHeader';
import Icon from '@/components/UI/Icon';

export default function CouponForm() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="couponFormTitle"
        >
            <PanelHeader title="Create coupon" id="couponFormTitle" />

            <form
                className="p-6"
                id="couponForm"
                action="/admin/marketing"
                method="post"
            >
                <div className="mb-4">
                    <label
                        htmlFor="couponCode"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Code
                    </label>
                    <input
                        type="text"
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand uppercase outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id="couponCode"
                        name="code"
                        placeholder="e.g. GIFT15"
                        pattern="[A-Za-z0-9]{4,20}"
                        required
                        aria-describedby="couponCodeHelp"
                    />
                    <div
                        id="couponCodeHelp"
                        className="mt-1.5 block text-sm text-brand-muted"
                    >
                        4–20 letters or digits, no spaces.
                    </div>
                </div>
                <div className="mb-4 grid grid-cols-12 gap-4">
                    <div className="col-span-12 min-[576px]:col-span-6 min-[1200px]:col-span-12 min-[1600px]:col-span-6">
                        <label
                            htmlFor="couponType"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Type
                        </label>
                        <div className="relative">
                            <select
                                className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                                id="couponType"
                                name="type"
                            >
                                <option value="percent">Percentage</option>
                                <option value="fixed">Fixed amount</option>
                                <option value="shipping">Free shipping</option>
                            </select>
                            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                                <Icon name="chevron-down" size={16} />
                            </span>
                        </div>
                    </div>
                    <div className="col-span-12 min-[576px]:col-span-6 min-[1200px]:col-span-12 min-[1600px]:col-span-6">
                        <label
                            htmlFor="couponValue"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Value
                        </label>
                        <input
                            type="number"
                            className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                            id="couponValue"
                            name="value"
                            min="0"
                            step="0.01"
                            placeholder="15"
                        />
                    </div>
                    <div className="col-span-12 min-[576px]:col-span-6 min-[1200px]:col-span-12 min-[1600px]:col-span-6">
                        <label
                            htmlFor="couponLimit"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Usage limit
                        </label>
                        <input
                            type="number"
                            className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                            id="couponLimit"
                            name="limit"
                            min="1"
                            placeholder="500"
                        />
                    </div>
                    <div className="col-span-12 min-[576px]:col-span-6 min-[1200px]:col-span-12 min-[1600px]:col-span-6">
                        <label
                            htmlFor="couponExpires"
                            className="mb-1.5 block text-sm font-medium text-brand"
                        >
                            Expires on
                        </label>
                        <input
                            type="date"
                            className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                            id="couponExpires"
                            name="expires"
                        />
                    </div>
                </div>
                <div className="mb-6 flex items-center gap-2">
                    <input
                        className="h-4 w-4 accent-brand"
                        type="checkbox"
                        role="switch"
                        id="couponPersonalizedOnly"
                        name="personalized_only"
                    />
                    <label
                        className="text-sm text-brand"
                        htmlFor="couponPersonalizedOnly"
                    >
                        Only for personalized products
                    </label>
                </div>
                <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 border border-brand bg-brand px-4 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                    Create coupon
                </button>
            </form>
        </section>
    );
}
