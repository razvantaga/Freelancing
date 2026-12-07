import Button from '@/components/UI/Button';
import Input from '@/components/UI/Input';
import FormField from '@/components/common/FormField';
import { accountAddressFields } from '@/lib/data';

export default function AddressForm({
    address,
    onChange,
    onSubmit,
    onCancel,
    isEditing,
}) {
    return (
        <form
            onSubmit={onSubmit}
            className="mb-8 border border-brand/10 bg-white p-5 md:p-7"
        >
            <h3 className="mb-6 font-display text-xl text-brand">
                {isEditing ? 'Edit address' : 'Add a new address'}
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">
                {accountAddressFields.map((field) => (
                    <FormField
                        key={field.name}
                        id={`address-${field.name}`}
                        label={field.label}
                        className={
                            field.name === 'address' ? 'sm:col-span-2' : ''
                        }
                    >
                        <Input
                            id={`address-${field.name}`}
                            type="text"
                            value={address[field.name]}
                            onChange={(event) =>
                                onChange(field.name, event.target.value)
                            }
                            placeholder={field.placeholder}
                            required={field.required}
                            autoComplete={
                                field.name === 'firstName'
                                    ? 'given-name'
                                    : field.name === 'lastName'
                                      ? 'family-name'
                                      : field.name === 'address'
                                        ? 'street-address'
                                        : field.name === 'city'
                                          ? 'address-level2'
                                          : field.name === 'postalCode'
                                            ? 'postal-code'
                                            : 'off'
                            }
                            className="w-full border border-brand/15 bg-brand-background px-4 py-3 text-sm text-brand transition-colors outline-none placeholder:text-brand-muted/60 focus:border-brand"
                        />
                    </FormField>
                ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
                <Button
                    type="submit"
                    className="bg-brand px-6 py-3 text-xs font-medium tracking-wider text-white uppercase transition-opacity hover:opacity-85"
                >
                    {isEditing ? 'Save address' : 'Add address'}
                </Button>

                <Button
                    type="button"
                    onClick={onCancel}
                    className="border border-brand/20 px-6 py-3 text-xs font-medium tracking-wider text-brand uppercase transition-colors hover:bg-brand-light/50"
                >
                    Cancel
                </Button>
            </div>
        </form>
    );
}
