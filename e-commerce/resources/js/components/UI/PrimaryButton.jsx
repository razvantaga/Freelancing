import { Link } from '@inertiajs/react';

import ArrowIcon from '@/components/common/ArrowIcon';
import Button from '@/components/UI/Button';

export default function PrimaryButton({
    href,
    onClick,
    children,
    icon,
    disabled = false,
    type = 'button',
    className = '',
    size = 'regular',
    variant = href ? 'link' : 'action',
}) {
    const horizontalPadding = size === 'compact' ? 'px-7' : 'px-8';
    const isLink = Boolean(href);
    const Component = isLink ? Link : Button;
    const variantClassName =
        variant === 'action'
            ? 'flex flex-1 items-center justify-center gap-2 bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-40'
            : `inline-flex items-center gap-4 bg-brand ${horizontalPadding} py-4 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand-muted`;
    const buttonIcon = icon ?? (isLink ? <ArrowIcon /> : null);

    return (
        <Component
            {...(isLink ? { href } : { type, onClick, disabled })}
            className={`${variantClassName} ${className}`}
        >
            {isLink ? (
                <>
                    {children}
                    {buttonIcon}
                </>
            ) : (
                <>
                    {buttonIcon}
                    {children}
                </>
            )}
        </Component>
    );
}
