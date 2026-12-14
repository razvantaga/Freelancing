import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import useData from "../../hooks/useData";
import FormField from "../UI/FormField";
import ModalHeading from "../common/ModalHeading";
import Modal from "../common/Modal";
import Button from "../UI/Button";
import { formatCurrency, isValidDate, getSubmitLabel } from "../../utils/helpers";
import { getInvoiceTotals } from "../../utils/calculation";

const emptyLine = { description: "", quantity: "1", unitPrice: "", discount: "0", vatRate: "0" };
const decimalPattern = /^\d+(?:\.\d{1,2})?$/;

const schemaLine = z.object({
    description: z
        .string()
        .trim()
        .min(1, "Description is required")
        .max(200, "Description cannot exceed 200 characters"),
    quantity: z
        .string()
        .trim()
        .regex(decimalPattern, "Enter a quantity with up to 2 decimal places")
        .refine((quantity) => Number(quantity) > 0, "Quantity must be greater than zero"),
    unitPrice: z
        .string()
        .trim()
        .regex(decimalPattern, "Enter a valid price with up to 2 decimal places")
        .refine((price) => Number(price) > 0, "Price must be greater than zero"),
    discount: z
        .string()
        .trim()
        .regex(decimalPattern, "Enter a discount between 0 and 100")
        .refine((discount) => Number(discount) <= 100, "Discount cannot exceed 100%"),
    vatRate: z
        .string()
        .trim()
        .regex(decimalPattern, "Enter a VAT rate between 0 and 100")
        .refine((vatRate) => Number(vatRate) <= 100, "VAT rate cannot exceed 100%"),
});

// Invoices saved before line items existed get one line holding their amount, so their total stays the same
function toFormLines(invoice) {
    if (invoice?.lines?.length) {
        return invoice.lines.map((line) => ({
            description: line.description,
            quantity: String(line.quantity),
            unitPrice: String(line.unitPrice),
            discount: String(line.discount),
            vatRate: String(line.vatRate),
        }));
    }

    return invoice ? [{ ...emptyLine, description: "Services", unitPrice: String(invoice.amount) }] : [emptyLine];
}

export default function InvoicesModal({ onClose, onSaveInvoice, invoices, invoice }) {
    const { clients } = useData();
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
            lines: z.array(schemaLine).min(1, "Add at least one line"),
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
            lines: toFormLines(invoice),
        },
        resolver: zodResolver(schemaInvoice),
        mode: "onTouched",
    });
    const { fields, append, remove } = useFieldArray({ control, name: "lines" });
    // Live totals while the user types; the same function calculates the saved amount
    const totals = getInvoiceTotals(useWatch({ control, name: "lines" }));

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

                <section aria-labelledby="invoice-lines-title" className="space-y-3">
                    <h3 id="invoice-lines-title" className="text-sm font-semibold text-zinc-900 dark:text-white">
                        Line items
                    </h3>

                    {fields.map((field, index) => (
                        <fieldset key={field.id} className="space-y-3 border border-zinc-200 p-4 dark:border-zinc-800">
                            <legend className="px-1 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                Line {index + 1}
                            </legend>

                            <FormField
                                autoComplete="off"
                                control={control}
                                id={`invoice-line-${field.id}-description`}
                                label="Description"
                                maxLength={200}
                                name={`lines.${index}.description`}
                                required
                            />

                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                <FormField
                                    control={control}
                                    id={`invoice-line-${field.id}-quantity`}
                                    inputMode="decimal"
                                    label="Quantity"
                                    min="0.01"
                                    name={`lines.${index}.quantity`}
                                    required
                                    step="0.01"
                                    type="number"
                                />
                                <FormField
                                    control={control}
                                    id={`invoice-line-${field.id}-price`}
                                    inputMode="decimal"
                                    label="Unit price"
                                    min="0.01"
                                    name={`lines.${index}.unitPrice`}
                                    required
                                    step="0.01"
                                    type="number"
                                />
                                <FormField
                                    control={control}
                                    id={`invoice-line-${field.id}-discount`}
                                    inputMode="decimal"
                                    label="Discount (%)"
                                    max="100"
                                    min="0"
                                    name={`lines.${index}.discount`}
                                    step="0.01"
                                    type="number"
                                />
                                <FormField
                                    control={control}
                                    id={`invoice-line-${field.id}-vat`}
                                    inputMode="decimal"
                                    label="VAT (%)"
                                    max="100"
                                    min="0"
                                    name={`lines.${index}.vatRate`}
                                    step="0.01"
                                    type="number"
                                />
                            </div>

                            <div className="flex items-center justify-between gap-3 text-sm">
                                <span className="text-zinc-500 dark:text-zinc-400">
                                    Line total{" "}
                                    <strong className="font-semibold text-zinc-900 dark:text-white">
                                        {formatCurrency(totals.lines[index]?.total ?? 0, 2)}
                                    </strong>
                                </span>
                                {/* The last remaining line cannot be removed, an invoice needs at least one */}
                                <button
                                    type="button"
                                    aria-label={`Remove line ${index + 1}`}
                                    className="cursor-pointer text-xs font-semibold uppercase tracking-wider text-rose-600 underline underline-offset-4 transition hover:text-rose-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:cursor-not-allowed disabled:no-underline disabled:opacity-40 dark:text-rose-400"
                                    disabled={fields.length === 1}
                                    onClick={() => remove(index)}
                                >
                                    Remove
                                </button>
                            </div>
                        </fieldset>
                    ))}

                    <Button
                        name="Add line"
                        variant="secondary"
                        type="button"
                        className="h-9 px-4 text-xs font-bold uppercase tracking-[0.15em]"
                        onClick={() => append(emptyLine)}
                    />

                    <dl className="space-y-1.5 border-t border-zinc-100 pt-4 text-sm dark:border-zinc-800">
                        <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                            <dt>Subtotal</dt>
                            <dd>{formatCurrency(totals.subtotal, 2)}</dd>
                        </div>
                        <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                            <dt>Discount</dt>
                            <dd>−{formatCurrency(totals.discount, 2)}</dd>
                        </div>
                        <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                            <dt>VAT</dt>
                            <dd>{formatCurrency(totals.vat, 2)}</dd>
                        </div>
                        <div className="flex justify-between font-semibold text-zinc-900 dark:text-white">
                            <dt>Total (USD)</dt>
                            <dd>{formatCurrency(totals.total, 2)}</dd>
                        </div>
                    </dl>
                </section>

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
