import PanelHeader from '@/components/common/admin/PanelHeader';
import ProgressBar from '@/components/common/admin/ProgressBar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import { COUPONS } from '@/lib/adminData.jsx';
import CopyButton from './CopyButton';

export default function CouponsTable() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="couponsTableTitle"
        >
            <PanelHeader
                title="Coupons"
                subtitle="5 discount codes"
                id="couponsTableTitle"
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:hover]:bg-brand-light/30 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">
                        Discount codes and usage
                    </caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">Code</th>
                            <th scope="col">Discount</th>
                            <th scope="col" className="w-1/4">
                                Usage
                            </th>
                            <th
                                scope="col"
                                className="hidden min-[768px]:table-cell"
                            >
                                Expires
                            </th>
                            <th scope="col">Status</th>
                            <th scope="col">
                                <span className="sr-only">Actions</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {COUPONS.map((coupon) => {
                            const usage = coupon.limit
                                ? Math.round((coupon.used / coupon.limit) * 100)
                                : 0;

                            return (
                                <tr
                                    className="transition-colors hover:bg-brand-background/70"
                                    key={coupon.code}
                                >
                                    <td>
                                        <span className="bg-primary/10 px-2 py-1 font-mono text-sm font-semibold text-brand">
                                            {coupon.code}
                                        </span>
                                    </td>
                                    <td className="text-sm whitespace-nowrap">
                                        {coupon.discount}
                                    </td>
                                    <td>
                                        <span className="mb-1 block min-w-24 text-sm whitespace-nowrap">
                                            {coupon.used} / {coupon.limit}
                                        </span>
                                        <ProgressBar
                                            value={usage}
                                            color={coupon.color}
                                            label={`${coupon.code} usage`}
                                            className="h-1.5! [&>div]:opacity-70"
                                        />
                                    </td>
                                    <td className="hidden text-sm whitespace-nowrap text-brand-muted min-[768px]:table-cell">
                                        {coupon.expires}
                                    </td>
                                    <td>
                                        <StatusBadge status={coupon.status} />
                                    </td>
                                    <td className="text-right">
                                        <CopyButton code={coupon.code} />
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
