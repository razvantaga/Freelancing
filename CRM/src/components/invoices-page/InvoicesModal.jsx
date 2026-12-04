import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import clients from "../../lib/clients.json";
import FormField from "../UI/FormField";
import ModalHeading from "../common/ModalHeading";
import Modal from "../common/Modal";
import Button from "../UI/Button";
import { isValidDate, getSubmitLabel } from "../../utils/helpers";

export default function InvoicesModal({ onClose, onSaveInvoice, invoices, invoice }) {
    const schemaInvoice = z
        .object({
            number: z
                .string()
                .trim()
                .min(4, "Invoice number must be at least 4 characters")
                .max(40, "Invoice number cannot exceed 40 characters")
                .refine(
                    (number) =>
                        !invoices.some(
                            (record) =>
                                record.id !== invoice?.id && record.number.toLowerCase() === number.toLowerCase(),
                        ),
                    "This invoice number already exists",
                ),
            clientId: z
                .string()
                .min(1, "Please select a client")
                .refine((clientId) => clients.some((client) => client.id === clientId), "Please select a valid client"),
            issueDate: z.string().refine(isValidDate, "Please enter a valid issue date"),
            dueDate: z.string().refine(isValidDate, "Please enter a valid due date"),
            amount: z
                .string()
                .trim()
                .regex(/^\d+(?:\.\d{1,2})?$/, "Enter a valid amount with up to 2 decimal places")
                .refine((amount) => Number(amount) > 0, "Amount must be greater than zero"),
        })
        .refine((invoice) => invoice.dueDate >= invoice.issueDate, {
            message: "Due date must be on or after the issue date",
            path: ["dueDate"],
        });

    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm({
        defaultValues: {
            number: invoice?.number ?? "",
            clientId: invoice?.clientId ?? "",
            issueDate: invoice?.issueDate ?? "",
            dueDate: invoice?.dueDate ?? "",
            amount: invoice ? String(invoice.amount) : "",
        },
        resolver: zodResolver(schemaInvoice),
        mode: "onTouched",
    });

    return (
        <Modal labelledBy="invoice-modal-title" onClose={onClose}>
            <ModalHeading
                id="invoice-modal-title"
                title={invoice ? `Edit invoice ${invoice.number}` : "Add new invoice"}
                subtitle={invoice ? "Update the invoice details." : "Add an invoice for one of your clients."}
            />

            <form className="space-y-4 p-6" noValidate onSubmit={handleSubmit(onSaveInvoice)}>
                <FormField
                    autoComplete="off"
                    control={control}
                    id="invoice-number"
                    label="Invoice number"
                    maxLength={40}
                    name="number"
                    required
                />
                <FormField as="select" control={control} id="invoice-client" label="Client" name="clientId" required>
                    <option value="">Select a client</option>
                    {clients.map((client) => (
                        <option key={client.id} value={client.id}>
                            {client.name}
                        </option>
                    ))}
                </FormField>

                <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                        control={control}
                        id="invoice-issue-date"
                        label="Issue date"
                        name="issueDate"
                        required
                        type="date"
                    />
                    <FormField
                        control={control}
                        id="invoice-due-date"
                        label="Due date"
                        name="dueDate"
                        required
                        type="date"
                    />
                </div>

                <FormField
                    control={control}
                    id="invoice-amount"
                    inputMode="decimal"
                    label="Amount (USD)"
                    min="0.01"
                    name="amount"
                    required
                    step="0.01"
                    type="number"
                />

                <div className="flex justify-end gap-2 border-t border-zinc-100 pt-5 dark:border-zinc-800">
                    <Button name="Cancel" variant="secondary" icon={null} type="button" onClick={onClose} />
                    <Button
                        name={getSubmitLabel(isSubmitting, Boolean(invoice), "invoice")}
                        icon={null}
                        type="submit"
                        disabled={isSubmitting}
                    />
                </div>
            </form>
        </Modal>
    );
}
