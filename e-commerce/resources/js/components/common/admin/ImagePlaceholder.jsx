import { adminAspectClass } from '@/lib/adminStyles';

export default function ImagePlaceholder({
    label,
    ratio = '1x1',
    className = '',
    labelClassName = 'p-2',
}) {
    return (
        <div
            className={
                adminAspectClass(ratio) +
                ' overflow-hidden bg-brand-light/60' +
                className
            }
        >
            <div
                className={
                    'flex items-center justify-center text-center text-sm text-brand-muted/70 ' +
                    labelClassName
                }
                role="img"
                aria-label={label}
            >
                {label}
            </div>
        </div>
    );
}
