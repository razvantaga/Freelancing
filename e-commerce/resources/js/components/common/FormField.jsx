import Input from '@/components/UI/Input';

const defaultInputClassName =
    'w-full border border-brand/15 bg-white px-4 py-3 text-sm text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand';

export default function FormField({
    label,
    id,
    name,
    type = 'text',
    value,
    onChange,
    required = false,
    placeholder = '',
    autoComplete,
    helpText,
    labelAside,
    labelRowClassName = '',
    children,
    className = '',
    labelClassName = 'mb-2 block text-xs font-medium text-brand',
    inputClassName = defaultInputClassName,
    showRequiredIndicator = false,
}) {
    const fieldId = id ?? name;

    return (
        <div className={className}>
            {labelAside || labelRowClassName ? (
                <div className={labelRowClassName}>
                    <label htmlFor={fieldId} className={labelClassName}>
                        {label}
                        {showRequiredIndicator && required && (
                            <span className="ml-1 text-red-700">*</span>
                        )}
                    </label>
                    {labelAside}
                </div>
            ) : (
                <label htmlFor={fieldId} className={labelClassName}>
                    {label}
                    {showRequiredIndicator && required && (
                        <span className="ml-1 text-red-700">*</span>
                    )}
                </label>
            )}

            {children ??
                (name ? (
                    <Input
                        id={fieldId}
                        name={name}
                        type={type}
                        value={value}
                        onChange={onChange}
                        required={required}
                        placeholder={placeholder}
                        autoComplete={autoComplete}
                        className={inputClassName}
                    />
                ) : null)}

            {helpText && (
                <p className="mt-2 text-xs leading-5 text-brand-muted">
                    {helpText}
                </p>
            )}
        </div>
    );
}
