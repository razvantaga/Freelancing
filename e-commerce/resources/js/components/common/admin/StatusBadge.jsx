import { STATUS_COLORS } from '@/lib/adminData.jsx';
import { adminColorClasses } from '@/lib/adminStyles';

export default function StatusBadge({ status }) {
    const color = STATUS_COLORS[status] || 'secondary';

    return (
        <span
            className={
                'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium whitespace-nowrap ' +
                adminColorClasses(color)
            }
        >
            <span
                className={
                    'h-1.5 w-1.5 shrink-0 rounded-full ' +
                    adminColorClasses(color, 'solid')
                }
                aria-hidden="true"
            />
            {status}
        </span>
    );
}
