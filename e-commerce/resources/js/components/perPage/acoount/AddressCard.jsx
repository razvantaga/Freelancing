import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';

export default function AddressCard({
    address,
    onEdit,
    onDelete,
    onSetDefault,
}) {
    return (
        <article
            className={`border bg-white p-5 md:p-6 ${
                address.isDefault ? 'border-brand' : 'border-brand/10'
            }`}
        >
            <div className="mb-5 flex items-center justify-between gap-3">
                <h3 className="font-display text-xl text-brand">
                    {address.label}
                </h3>

                {address.isDefault && (
                    <span className="bg-brand-light px-3 py-1 text-[10px] font-semibold tracking-wider text-brand uppercase">
                        Default
                    </span>
                )}
            </div>

            <address className="space-y-1 text-sm leading-6 text-brand-muted not-italic">
                <p className="font-medium text-brand">
                    {address.firstName} {address.lastName}
                </p>

                <p>{address.address}</p>

                <p>
                    {address.postalCode} {address.city}
                </p>

                <p>{address.country}</p>

                <p>{address.phone}</p>
            </address>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-brand/10 pt-4">
                <Button
                    type="button"
                    onClick={() => onEdit(address)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:opacity-60"
                >
                    <Icon name="editLine" size={14} />
                    Edit
                </Button>

                {!address.isDefault && (
                    <Button
                        type="button"
                        onClick={() => onSetDefault(address.id)}
                        className="text-xs font-medium text-brand-muted hover:text-brand"
                    >
                        Set as default
                    </Button>
                )}

                <Button
                    type="button"
                    onClick={() => onDelete(address.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 hover:opacity-60"
                >
                    <Icon name="trash" size={14} />
                    Delete
                </Button>
            </div>
        </article>
    );
}
