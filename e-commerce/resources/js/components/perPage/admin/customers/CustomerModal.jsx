import { store as storeCustomer, update as updateCustomer } from '@/actions/App/Http/Controllers/Admin/CustomerController';

import Modal from '@/components/common/admin/Modal';
import PanelHeader from '@/components/common/admin/PanelHeader';
import Icon from '@/components/UI/Icon';
import { checkoutCountries } from '@/lib/data';
import CustomerKpis from './CustomerKpis';
import CustomerOrders from './CustomerOrders';
import FavouriteProducts from './FavouriteProducts';
import SpendingChart from './SpendingChart';
import { useForm } from '@inertiajs/react';

const labelClass = 'mb-1.5 block text-sm font-medium text-brand';
const inputClass =
    'w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand';
const selectClass =
    'w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand';

// Add / edit customer dialog. customer is the table row (null when adding).
// The activity panels are demo data and only shown for existing customers.
export default function CustomerModal({ isOpen, customer, onClose }) {
    const isEditing = Boolean(customer);

    function validateCustomer(values) {
        const validationErrors = {};

        // Name
        if (!values.name?.trim()) {
            validationErrors.name = 'Name is required.';
        } else if (values.name.length > 255) {
            validationErrors.name = 'Name cannot exceed 255 characters.';
        }

        // Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!values.email?.trim()) {
            validationErrors.email = 'Email is required.';
        } else if (!emailRegex.test(values.email)) {
            validationErrors.email = 'Please enter a valid email address.';
        } else if (values.email.length > 255) {
            validationErrors.email = 'Email cannot exceed 255 characters.';
        }

        // Phone
        if (values.phone?.trim() && values.phone.length > 30) {
            validationErrors.phone = 'Phone number cannot exceed 30 characters.';
        } else if (
            values.phone?.trim() &&
            !/^[+]?[\d\s()-]+$/.test(values.phone)
        ) {
            validationErrors.phone = 'Please enter a valid phone number.';
        }

        // Address
        if (!values.address?.trim()) {
            validationErrors.address = 'Address is required.';
        } else if (values.address.length > 255) {
            validationErrors.address = 'Address cannot exceed 255 characters.';
        }

        // City
        if (!values.city?.trim()) {
            validationErrors.city = 'City is required.';
        } else if (values.city.length > 100) {
            validationErrors.city = 'City cannot exceed 100 characters.';
        }

        // Postal code
        if (!values.postal_code?.trim()) {
            validationErrors.postal_code = 'Postal code is required.';
        } else if (values.postal_code.length > 20) {
            validationErrors.postal_code =
                'Postal code cannot exceed 20 characters.';
        }

        // Country
        if (!values.country_code) {
            validationErrors.country_code = 'Please select a country.';
        }

        return validationErrors;
    }

    const form = useForm({
        name: customer?.name ?? '',
        email: customer?.email ?? '',
        phone: customer?.phone ?? '',
        address: customer?.address ?? '',
        city: customer?.city ?? '',
        postal_code: customer?.postal_code ?? '',
        country_code: customer?.country_code ?? 'RO',
        newsletter: Boolean(customer?.newsletter),
    });

    const { data, setData, processing, errors, reset, clearErrors, setError } = form;

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        const nextValue = type === 'checkbox' ? checked : value;

        setData(name, nextValue);

        if (errors[name]) {
            const fieldError = validateCustomer({
                ...data,
                [name]: nextValue,
            })[name];

            if (fieldError) {
                setError(name, fieldError);
            } else {
                clearErrors(name);
            }
        }
    }

    function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = validateCustomer(data);

        if (Object.keys(validationErrors).length > 0) {
            clearErrors();
            setError(validationErrors);
            return;
        }

        if (isEditing) {
            form.submit(updateCustomer(customer.id), {
                preserveScroll: true,
                // The redirect reloads the table; the modal closes on success.
                onSuccess: () => onClose(),
            });
        } else {
            form.submit(storeCustomer(), {
                preserveScroll: true,
                onSuccess: () => {
                    reset();
                    onClose();
                },
            });
        }
    }

    return (
        <Modal
            id="customerModal"
            isOpen={isOpen}
            onClose={onClose}
            title={isEditing ? 'Edit ' + customer.name : 'Add customer'}
            widthClassName={isEditing ? 'max-w-6xl' : 'max-w-2xl'}
            footer={
                <>
                    <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="customerModalForm"
                        className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        disabled={processing}
                    >
                        {isEditing ? (
                            <>
                                <Icon name="check" size={16} /> Save changes
                            </>
                        ) : (
                            <>
                                <Icon name="user-plus" size={16} /> Add customer
                            </>
                        )}
                    </button>
                </>
            }
        >
            <form
                id="customerModalForm"
                onSubmit={(event) => handleSubmit(event)}
            >
                <div className="grid grid-cols-12 gap-6">
                    <div
                        className={
                            'col-span-12 grid content-start gap-6' +
                            (isEditing ? ' min-[1200px]:col-span-4' : '')
                        }
                    >
                        <section
                            className="min-w-0 border border-brand/10 bg-white text-brand"
                            aria-labelledby="customerProfileTitle"
                        >
                            <PanelHeader
                                title="Profile"
                                id="customerProfileTitle"
                            />
                            <div className="p-6">
                                <div className="mb-4">
                                    <label
                                        htmlFor="customerName"
                                        className={labelClass}
                                    >
                                        Full name
                                    </label>
                                    <input
                                        type="text"
                                        id="customerName"
                                        name="name"
                                        defaultValue={data.name}
                                        placeholder="e.g. Maria Ionescu"
                                        className={inputClass}
                                        onChange={handleChange}
                                    />
                                    {errors.name && (
                                        <p className="mt-1 mb-4 text-sm text-red-600">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <label
                                        htmlFor="customerEmail"
                                        className={labelClass}
                                    >
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="customerEmail"
                                        name="email"
                                        defaultValue={data.email}
                                        placeholder="name@example.com"
                                        className={inputClass}
                                        onChange={handleChange}
                                    />
                                    {errors.email && (
                                        <p className="mt-1 mb-4 text-sm text-red-600">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <label
                                        htmlFor="customerPhone"
                                        className={labelClass}
                                    >
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        id="customerPhone"
                                        name="phone"
                                        defaultValue={data.phone}
                                        placeholder="+40 700 000 000"
                                        className={inputClass}
                                        onChange={handleChange}
                                    />
                                    {errors.phone && (
                                        <p className="mt-1 mb-4 text-sm text-red-600">
                                            {errors.phone}
                                        </p>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <label
                                        htmlFor="customeraddress"
                                        className={labelClass}
                                    >
                                        Address
                                    </label>
                                    <input
                                        type="text"
                                        id="customeraddress"
                                        name="address"
                                        defaultValue={data.address}
                                        placeholder="Street, number"
                                        className={inputClass}
                                        onChange={handleChange}
                                    />
                                    {errors.address && (
                                        <p className="mt-1 mb-4 text-sm text-red-600">
                                            {errors.address}
                                        </p>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <label
                                        htmlFor="customerCity"
                                        className={labelClass}
                                    >
                                        City
                                    </label>
                                    <input
                                        type="text"
                                        id="customerCity"
                                        name="city"
                                        defaultValue={data.city}
                                        placeholder="e.g. Bucharest"
                                        className={inputClass}
                                        onChange={handleChange}
                                    />
                                    {errors.city && (
                                        <p className="mt-1 mb-4 text-sm text-red-600">
                                            {errors.city}
                                        </p>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <label
                                        htmlFor="customerPostalCode"
                                        className={labelClass}
                                    >
                                        Postal code
                                    </label>
                                    <input
                                        type="text"
                                        id="customerPostalCode"
                                        name="postal_code"
                                        defaultValue={data.postal_code}
                                        placeholder="e.g. 010101"
                                        className={inputClass}
                                        onChange={handleChange}
                                    />
                                    {errors.postal_code && (
                                        <p className="mt-1 mb-4 text-sm text-red-600">
                                            {errors.postal_code}
                                        </p>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <label
                                        htmlFor="customerCountry"
                                        className={labelClass}
                                    >
                                        Country
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="customerCountry"
                                            name="country_code"
                                            defaultValue={data.country_code}
                                            className={selectClass}
                                            onChange={handleChange}
                                        >
                                            {checkoutCountries.map(
                                                (country) => (
                                                    <option
                                                        key={country.value}
                                                        value={country.value}
                                                    >
                                                        {country.label}
                                                    </option>
                                                ),
                                            )}
                                        </select>
                                        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                                            <Icon
                                                name="chevron-down"
                                                size={16}
                                            />
                                        </span>
                                    </div>
                                    {errors.country_code && (
                                        <p className="mt-1 mb-4 text-sm text-red-600">
                                            {errors.country_code}
                                        </p>
                                    )}
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="customerNewsletter"
                                        name="newsletter"
                                        checked={data.newsletter}
                                        className="h-4 w-4 accent-brand"
                                        onChange={handleChange}
                                    />
                                    <label
                                        htmlFor="customerNewsletter"
                                        className="text-sm text-brand"
                                    >
                                        Subscribed to newsletter
                                    </label>
                                </div>
                            </div>
                        </section>
                        {isEditing && <FavouriteProducts />}
                    </div>

                    {isEditing && (
                        <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-8">
                            <CustomerKpis />
                            <SpendingChart />
                            <CustomerOrders />
                        </div>
                    )}
                </div>
            </form>
        </Modal>
    );
}
