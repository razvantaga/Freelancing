import { useEffect, useRef } from 'react';
import { adminColorClasses } from '@/lib/adminStyles';

export default function ProgressBar({
    value,
    color = 'primary',
    label = 'Progress',
    className = '',
}) {
    const barRef = useRef(null);

    useEffect(() => {
        const number = parseFloat(value);

        if (!barRef.current) {
            return;
        }

        if (Number.isNaN(number)) {
            console.warn('ProgressBar: invalid value', value);
            return;
        }

        barRef.current.style.width = Math.min(Math.max(number, 0), 100) + '%';
    }, [value]);

    return (
        <div
            className={'h-2 w-full overflow-hidden bg-brand-light ' + className}
            role="progressbar"
            aria-label={label}
            aria-valuenow={value}
            aria-valuemin="0"
            aria-valuemax="100"
        >
            <div
                className={
                    'h-full transition-all ' + adminColorClasses(color, 'solid')
                }
                ref={barRef}
            />
        </div>
    );
}
