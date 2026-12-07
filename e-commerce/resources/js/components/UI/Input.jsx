import { forwardRef } from 'react';

const defaultInputClassName =
    'w-full border border-brand/15 bg-white px-4 py-3 text-sm text-brand outline-none transition-colors placeholder:text-brand-muted/50 focus:border-brand';

const nativeControlTypes = new Set([
    'button',
    'checkbox',
    'file',
    'hidden',
    'image',
    'radio',
    'range',
    'reset',
    'submit',
]);

const Input = forwardRef(function Input(
    { type = 'text', className, ...props },
    ref,
) {
    const resolvedClassName =
        className ??
        (nativeControlTypes.has(type) ? '' : defaultInputClassName);

    return (
        <input
            {...props}
            ref={ref}
            type={type}
            className={resolvedClassName}
        />
    );
});

export default Input;
