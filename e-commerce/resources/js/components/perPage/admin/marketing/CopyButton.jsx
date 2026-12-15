import Icon from '@/components/UI/Icon';
import { COPY_FEEDBACK_DURATION } from '@/lib/adminData.jsx';
import { useEffect, useState } from 'react';

export default function CopyButton({ code }) {
    const [status, setStatus] = useState('idle');

    useEffect(() => {
        if (status === 'idle') {
            return undefined;
        }

        const timer = setTimeout(
            () => setStatus('idle'),
            COPY_FEEDBACK_DURATION,
        );

        return () => clearTimeout(timer);
    }, [status]);

    function handleClick() {
        if (!navigator.clipboard) {
            console.error('CopyButton: Clipboard API is not available');
            setStatus('failed');
            return;
        }

        navigator.clipboard
            .writeText(code)
            .then(() => setStatus('copied'))
            .catch((error) => {
                console.error(`CopyButton: could not copy "${code}"`, error);
                setStatus('failed');
            });
    }

    const labels = {
        idle: `Copy code ${code}`,
        copied: `Copied ${code}`,
        failed: `Could not copy ${code}`,
    };
    const stateClass =
        status === 'copied'
            ? ' text-success'
            : status === 'failed'
                ? ' text-danger'
                : '';

    return (
        <button
            type="button"
            className={`inline-flex items-center justify-center gap-2 border border-0 border-brand/10 bg-white font-medium text-brand transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 p-2${stateClass}`}
            aria-label={labels[status]}
            onClick={handleClick}
        >
            <Icon name="copy" size={16} />
        </button>
    );
}
