import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import FormField from "../UI/FormField";
import ModalHeading from "../common/ModalHeading";
import Modal from "../common/Modal";
import Button from "../UI/Button";
import { getSubmitLabel } from "../../utils/helpers";

const countries = [
    "Romania",
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "France",
    "Germany",
    "Italy",
    "Spain",
    "Other",
];

const schemaClient = z.object({
    companyName: z.string().trim().min(3, "Company name must be at least 3 characters"),
    firstName: z.string().trim().min(3, "First name must be at least 3 characters"),
    lastName: z.string().trim().min(3, "Last name must be at least 3 characters"),
    email: z.string().email("Please enter a valid email address"),
    phone: z
        .string()
        .min(1, "Phone number is required")
        .regex(/^(?:\+40|0040|0)?7[0-9]{8}$/, "Please enter a valid phone number (e.g. 0722123456)"),
    website: z.string().min(1, "Website is required").url("Please enter a valid URL (e.g. https://google.com)"),
    street: z.string().min(1, "Street address is required"),
    city: z.string().trim().min(1, "City is required"),
    county: z.string().trim().min(1, "State / County is required"),
    postalCode: z
        .string()
        .trim()
        .regex(/^\d{6}$/, "Postal code must have exactly 6 digits"),
    country: z.string().trim().min(1, "Please select a country"),
    status: z.string().refine((value) => ["active", "inactive", "lead"].includes(value), "Please select a status"),
    notes: z.string(),
});

export default function ClientModal({ onClose, client, onSaveClient }) {
    const contactNames = (client?.contact.name ?? "").trim().split(/\s+/).filter(Boolean);
    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm({
        defaultValues: {
            companyName: client?.name ?? "",
            firstName: contactNames[0] ?? "",
            lastName: contactNames.slice(1).join(" "),
            email: client?.contact.email ?? "",
            phone: client?.contact.phone ?? "",
            website: client?.website ?? "",
            street: client?.address.street ?? "",
            city: client?.address.city ?? "",
            county: client?.address.county ?? "",
            postalCode: client?.address.postalCode ?? "",
            country: client?.address.country ?? "",
            status: client?.status ?? "",
            notes: client?.notes ?? "",
        },
        resolver: zodResolver(schemaClient),
        mode: "onTouched",
    });

    return (
        <Modal labelledBy="client-modal-title" onClose={onClose}>
            <ModalHeading
                id="client-modal-title"
                title={client ? "Edit client" : "Add new client"}
                subtitle={
                    client
                        ? "Update company and contact details."
                        : "Add company and contact details to your client list."
                }
            />

            <form className="space-y-6 p-6" noValidate onSubmit={handleSubmit(onSaveClient)}>
                <section aria-labelledby="company-information-title">
                    <div className="mb-4 flex items-center gap-2">
                        <h3
                            id="company-information-title"
                            className="text-sm font-semibold text-zinc-900 dark:text-white"
                        >
                            Client information
                        </h3>
                        <span className="bg-orange-50 px-2 py-0.5 text-[10px] font-semibold text-orange-700 dark:bg-orange-500/10 dark:text-orange-300">
                            Recommended
                        </span>
                    </div>

                    <div className="space-y-4">
                        <FormField
                            autoComplete="organization"
                            control={control}
                            id="companyName"
                            label="Company name"
                            maxLength={120}
                            name="companyName"
                            required
                        />

                        <div className="grid gap-4 sm:grid-cols-2">
                            <FormField
                                autoComplete="given-name"
                                control={control}
                                id="firstName"
                                label="Contact person – First name"
                                maxLength={80}
                                name="firstName"
                                required
                            />
                            <FormField
                                autoComplete="family-name"
                                control={control}
                                id="lastName"
                                label="Contact person – Last name"
                                maxLength={80}
                                name="lastName"
                                required
                            />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <FormField
                                autoComplete="email"
                                control={control}
                                id="email"
                                label="Email address"
                                maxLength={254}
                                name="email"
                                required
                                type="email"
                            />
                            <FormField
                                autoComplete="tel"
                                control={control}
                                id="phone"
                                label="Phone number"
                                maxLength={40}
                                name="phone"
                                required
                                type="tel"
                            />
                        </div>

                        <FormField
                            autoComplete="url"
                            control={control}
                            id="website"
                            label="Website"
                            maxLength={2048}
                            name="website"
                            placeholder="https://example.com"
                            required
                            type="url"
                        />
                    </div>
                </section>

                <section
                    className="border-t border-zinc-100 pt-5 dark:border-zinc-800"
                    aria-labelledby="address-information-title"
                >
                    <h3
                        id="address-information-title"
                        className="mb-4 text-sm font-semibold text-zinc-900 dark:text-white"
                    >
                        Address information
                    </h3>
                    <div className="space-y-4">
                        <FormField
                            autoComplete="street-address"
                            control={control}
                            id="street"
                            label="Street address"
                            maxLength={160}
                            name="street"
                            required
                        />
                        <div className="grid gap-4 sm:grid-cols-2">
                            <FormField
                                autoComplete="address-level2"
                                control={control}
                                id="city"
                                label="City"
                                maxLength={100}
                                name="city"
                                required
                            />
                            <FormField
                                autoComplete="address-level1"
                                control={control}
                                id="county"
                                label="State / County"
                                maxLength={100}
                                name="county"
                                required
                            />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <FormField
                                autoComplete="postal-code"
                                control={control}
                                id="postalCode"
                                label="ZIP / Postal code"
                                maxLength={20}
                                name="postalCode"
                                required
                            />
                            <FormField
                                as="select"
                                autoComplete="country-name"
                                control={control}
                                id="country"
                                label="Country"
                                name="country"
                                required
                            >
                                <option value="">Select a country</option>
                                {countries.map((country) => (
                                    <option key={country} value={country}>
                                        {country}
                                    </option>
                                ))}
                            </FormField>
                        </div>
                    </div>
                </section>

                <section
                    className="border-t border-zinc-100 pt-5 dark:border-zinc-800"
                    aria-labelledby="additional-information-title"
                >
                    <h3
                        id="additional-information-title"
                        className="mb-4 text-sm font-semibold text-zinc-900 dark:text-white"
                    >
                        Additional information
                    </h3>
                    <div className="space-y-4">
                        <FormField
                            as="select"
                            control={control}
                            id="status"
                            label="Client status"
                            name="status"
                            required
                        >
                            <option value="">Select a status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="lead">Lead</option>
                        </FormField>
                        <FormField
                            as="textarea"
                            className="h-auto resize-y py-2.5"
                            control={control}
                            id="notes"
                            label="Notes"
                            maxLength={2000}
                            name="notes"
                            rows={3}
                        />
                    </div>
                </section>

                <div className="flex justify-end gap-2 border-t border-zinc-100 pt-5 dark:border-zinc-800">
                    <Button name="Cancel" variant="secondary" icon={null} type="button" onClick={onClose} />
                    <Button
                        name={getSubmitLabel(isSubmitting, Boolean(client), "client")}
                        icon={null}
                        type="submit"
                        disabled={isSubmitting}
                    />
                </div>
            </form>
        </Modal>
    );
}
