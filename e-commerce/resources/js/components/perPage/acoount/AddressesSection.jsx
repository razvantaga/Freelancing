import { useState } from 'react';

import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import { initialAccountAddress } from '@/lib/data';
import AddressCard from './AddressCard';
import AddressForm from './AddressForm';

export default function AddressesSection({
    addresses,
    onAdd,
    onEdit,
    onDelete,
    onSetDefault,
}) {
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formAddress, setFormAddress] = useState(initialAccountAddress);

    const resetForm = () => {
        setShowForm(false);
        setEditingId(null);
        setFormAddress(initialAccountAddress);
    };

    const handleEdit = (address) => {
        setEditingId(address.id);
        setFormAddress({ ...address });
        setShowForm(true);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (editingId !== null) {
            onEdit(editingId, formAddress);
        } else {
            onAdd(formAddress);
        }

        resetForm();
    };

    return (
        <section>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                <SectionHeading
                    title="Saved addresses"
                    description="Manage the addresses used for your deliveries."
                />

                <Button
                    type="button"
                    onClick={() => {
                        resetForm();
                        setShowForm(true);
                    }}
                    className="inline-flex items-center gap-2 bg-brand px-4 py-3 text-xs font-medium tracking-wider text-white uppercase transition-opacity hover:opacity-85"
                >
                    <Icon name="plus" size={15} />
                    Add address
                </Button>
            </div>

            {showForm && (
                <AddressForm
                    address={formAddress}
                    onChange={(name, value) =>
                        setFormAddress((current) => ({
                            ...current,
                            [name]: value,
                        }))
                    }
                    onSubmit={handleSubmit}
                    onCancel={resetForm}
                    isEditing={editingId !== null}
                />
            )}

            {addresses.length === 0 ? (
                <div className="border border-brand/10 bg-white px-6 py-12 text-center">
                    <Icon
                        name="map-pin"
                        size={32}
                        className="mx-auto text-brand-muted"
                    />

                    <p className="mt-4 text-sm text-brand-muted">
                        You haven't saved any addresses yet.
                    </p>
                </div>
            ) : (
                <div className="grid gap-5 md:grid-cols-2">
                    {addresses.map((address) => (
                        <AddressCard
                            key={address.id}
                            address={address}
                            onEdit={handleEdit}
                            onDelete={onDelete}
                            onSetDefault={onSetDefault}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
