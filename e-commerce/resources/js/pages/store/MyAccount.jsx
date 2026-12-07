// devide into components: AccountSidebar, OrderStatus, OrdersSection, AddressCard, AddressForm, AddressesSection, ProfileSection

import { usePage } from '@inertiajs/react';
import { useState } from 'react';

import Breadcrumb from '@/components/common/Breadcrumb';
import PageHeader from '@/components/common/PageHeader';
import AccountSidebar from '@/components/perPage/acoount/AccountSidebar';
import AddressesSection from '@/components/perPage/acoount/AddressesSection';
import OrdersSection from '@/components/perPage/acoount/OrderSection';
import ProfileSection from '@/components/perPage/acoount/ProfileSection';
import StoreLayout from '@/layouts/StoreLayout';
import {
    accountDemoAddresses,
    accountDemoOrders,
    initialAccountProfile,
} from '@/lib/data';

export default function MyAccount() {
    const { auth } = usePage().props;

    const authenticatedUser = auth?.user;

    const user = {
        firstName:
            authenticatedUser?.first_name ||
            authenticatedUser?.name?.split(' ')[0] ||
            initialAccountProfile.firstName,
        lastName:
            authenticatedUser?.last_name ||
            authenticatedUser?.name?.split(' ').slice(1).join(' ') ||
            initialAccountProfile.lastName,
        email: authenticatedUser?.email || initialAccountProfile.email,
        phone: authenticatedUser?.phone || initialAccountProfile.phone,
    };

    const [activeTab, setActiveTab] = useState('orders');
    const [orders, setOrders] = useState(accountDemoOrders);
    const [addresses, setAddresses] = useState(accountDemoAddresses);

    const handleAddAddress = (newAddress) => {
        const address = {
            ...newAddress,
            id: Date.now(),
            isDefault: addresses.length === 0,
        };

        setAddresses((current) => [...current, address]);
    };

    const handleEditAddress = (id, updatedAddress) => {
        setAddresses((current) =>
            current.map((address) =>
                address.id === id ? { ...address, ...updatedAddress } : address,
            ),
        );
    };

    const handleDeleteAddress = (id) => {
        const addressToDelete = addresses.find((address) => address.id === id);

        if (!window.confirm('Are you sure you want to delete this address?')) {
            return;
        }

        const remainingAddresses = addresses.filter(
            (address) => address.id !== id,
        );

        if (addressToDelete?.isDefault && remainingAddresses.length > 0) {
            remainingAddresses[0].isDefault = true;
        }

        setAddresses(remainingAddresses);
    };

    const handleSetDefaultAddress = (id) => {
        setAddresses((current) =>
            current.map((address) => ({
                ...address,
                isDefault: address.id === id,
            })),
        );
    };

    return (
        <StoreLayout activePage="account">
            <main>
                <PageHeader
                    className="border-b border-brand/10"
                    containerClassName="mx-auto max-w-7xl px-5 pt-10 pb-12 md:px-8 md:pt-14 md:pb-16"
                    eyebrow="Your personal space"
                    eyebrowClassName="mb-4 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase"
                    title="My Account"
                    titleClassName="font-display text-4xl tracking-tight text-brand md:text-5xl lg:text-6xl"
                    description="Manage your orders, addresses and personal details."
                    descriptionClassName="mt-5 max-w-xl text-base leading-7 text-brand-muted"
                >
                    <Breadcrumb
                        page="My Account"
                        className="mb-8"
                        listClassName="flex items-center text-sm text-brand-muted"
                    />
                </PageHeader>

                <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-12">
                    <AccountSidebar
                        user={user}
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                    />

                    <div className="min-w-0">
                        {activeTab === 'orders' && (
                            <OrdersSection orders={orders} />
                        )}

                        {activeTab === 'addresses' && (
                            <AddressesSection
                                addresses={addresses}
                                onAdd={handleAddAddress}
                                onEdit={handleEditAddress}
                                onDelete={handleDeleteAddress}
                                onSetDefault={handleSetDefaultAddress}
                            />
                        )}

                        {activeTab === 'profile' && (
                            <ProfileSection user={user} />
                        )}
                    </div>
                </div>
            </main>
        </StoreLayout>
    );
}
