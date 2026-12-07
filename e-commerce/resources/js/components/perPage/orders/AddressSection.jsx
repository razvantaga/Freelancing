import FormField from '@/components/common/FormField';
import SectionHeading from '@/components/common/SectionHeading';
import Input from '@/components/UI/Input';

export default function AddressSection({ formData, onChange, countries }) {
    return (
        <section className="mb-12">
            <SectionHeading
                className="mb-5"
                number="2"
                title="Shipping address"
                titleClassName="font-display text-xl text-brand sm:text-2xl"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <FormField
                    label="First name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={onChange}
                    autoComplete="given-name"
                    required
                />

                <FormField
                    label="Last name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={onChange}
                    autoComplete="family-name"
                    required
                />

                <FormField
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={onChange}
                    autoComplete="address-line1"
                    placeholder="Street and house number"
                    className="sm:col-span-2"
                    required
                />

                <FormField
                    label="Apartment, suite, etc. (optional)"
                    name="address2"
                    value={formData.address2}
                    onChange={onChange}
                    autoComplete="address-line2"
                    className="sm:col-span-2"
                />

                <FormField
                    label="Country"
                    name="country"
                    className="sm:col-span-2"
                >
                    <select
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={onChange}
                        autoComplete="country"
                        required
                        className="w-full border border-brand/15 bg-white px-4 py-3 text-sm text-brand outline-none focus:border-brand"
                    >
                        <option value="">Choose a country</option>
                        {countries.map((country) => (
                            <option key={country.value} value={country.value}>
                                {country.label}
                            </option>
                        ))}
                    </select>
                </FormField>

                <FormField
                    label="City"
                    name="city"
                    value={formData.city}
                    onChange={onChange}
                    autoComplete="address-level2"
                    required
                />

                <FormField
                    label="Postal code"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={onChange}
                    autoComplete="postal-code"
                    required
                />

                <FormField
                    label="Phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={onChange}
                    autoComplete="tel"
                    placeholder="+40"
                    helpText="Used by the courier to contact you about delivery."
                    className="sm:col-span-2"
                    required
                />
            </div>

            <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm text-brand-muted">
                <Input
                    type="checkbox"
                    name="billingSame"
                    checked={formData.billingSame}
                    onChange={onChange}
                    className="h-4 w-4 accent-brand"
                />
                Billing address is the same as shipping
            </label>
        </section>
    );
}
