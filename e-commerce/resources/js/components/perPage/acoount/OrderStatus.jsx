import { accountOrderStatusStyles } from '@/lib/data';

export default function OrderStatus({ status }) {
    return (
        <span
            className={`inline-flex px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                accountOrderStatusStyles[status] || 'bg-gray-100 text-gray-600'
            }`}
        >
            {status}
        </span>
    );
}
