import { adminColorClasses } from '@/lib/adminStyles';

export default function Avatar({ name, color = 'primary', size = '' }) {
    const initials = (name || '')
        .split(' ')
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join('');

    return (
        <span
            className={
                'dash-avatar ' +
                (size ? 'dash-avatar-' + size + ' ' : '') +
                'inline-flex shrink-0 items-center justify-center rounded-full font-bold uppercase' +
                adminColorClasses(color)
            }
            aria-hidden="true"
        >
            {initials}
        </span>
    );
}
