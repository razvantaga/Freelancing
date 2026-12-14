import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import useData from "../../hooks/useData";
import FormField from "../UI/FormField";
import ModalHeading from "../common/ModalHeading";
import Modal from "../common/Modal";
import Button from "../UI/Button";
import { isValidDate, getSubmitLabel } from "../../utils/helpers";

// initialValues: optional starting values for a new payment, e.g. { invoiceId, clientId, amount } from an invoice
export default function PaymentsModal({ onClose, onSavePayment, payment, initialValues }) {
    const { clients, invoices } = useData();

    // Most that can still be paid on an invoice; a received payment being edited already counts in the balance
    const getPayableAmount = (invoiceId) => {
        const invoice = invoices.find((record) => record.id === invoiceId);
        if (!invoice) return 0;
        const ownAmount = payment?.invoiceId === invoiceId && payment.status === "received" ? payment.amount : 0;
        return Math.round(((invoice.balance ?? invoice.amount) + ownAmount) * 100) / 100;
    };

    const schemaPayment = z.object({
        clientId: z
            .string()
            .min(1, "Please select a client")
            .refine((clientId) => clients.some((client) => client.id === clientId), "Please select a valid client"),
        invoiceId: z
            .string()
            .min(1, "Please select an invoice")
            .refine(
                (invoiceId) => invoices.some((invoice) => invoice.id === invoiceId),
                "Please select a valid invoice",
            ),
        date: z.string().refine(isValidDate, "Please enter a valid payment date"),
        amount: z
            .string()
            .trim()
            .regex(/^\d+(?:\.\d{1,2})?$/, "Enter a valid amount with up to 2 decimal places")
            .refine((amount) => Number(amount) > 0, "Amount must be greater than zero"),
        currency: z.string().trim().min(1, "Currency is required"),
        method: z.enum(["card", "bank_transfer"], { message: "Please select a payment method" }),
    })
        // A payment counts towards its invoice, so both must belong to the same client
        .refine(
            (values) =>
                invoices.find((invoice) => invoice.id === values.invoiceId)?.clientId === values.clientId,
            { message: "This invoice belongs to another client", path: ["invoiceId"] },
        )
        // No overpayment: the amount cannot be more than what is still owed on the invoice
        .refine((values) => Number(values.amount) <= getPayableAmount(values.invoiceId), {
            message: "Amount cannot be more than the balance due on this invoice",
            path: ["amount"],
        });

    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm({
        defaultValues: {
            invoiceId: payment?.invoiceId ?? initialValues?.invoiceId ?? "",
            clientId: payment?.clientId ?? initialValues?.clientId ?? "",
            date: payment?.date ?? initialValues?.date ?? "",
            amount: payment ? String(payment.amount) : (initialValues?.amount ?? ""),
            currency: payment?.currency ?? initialValues?.currency ?? "USD",
            method: payment?.method ?? "card",
        },
        resolver: zodResolver(schemaPayment),
        mode: "onTouched",
    });

    return (
        <Modal labelledBy="payment-modal-title" onClose={onClose}>
            <ModalHeading
                id="payment-modal-title"
                title={payment ? "Edit payment" : "Add new payment"}
                subtitle={payment ? "Update the payment details." : "Add a payment for one of your client's invoices."}
            />

            <form className="space-y-4 p-6" noValidate onSubmit={handleSubmit(onSavePayment)}>
                <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                        as="select"
                        control={control}
                        id="payment-invoice"
                        label="Invoice"
                        name="invoiceId"
                        required
                    >
                        <option value="">Select an invoice</option>
                        {invoices.map((invoice) => (
                            <option key={invoice.id} value={invoice.id}>
                                {invoice.number}
                            </option>
                        ))}
                    </FormField>
                    <FormField
                        as="select"
                        control={control}
                        id="payment-client"
                        label="Client"
                        name="clientId"
                        required
                    >
                        <option value="">Select a client</option>
                        {clients.map((client) => (
                            <option key={client.id} value={client.id}>
                                {client.name}
                            </option>
                        ))}
                    </FormField>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                    <FormField control={control} id="payment-date" label="Date" name="date" required type="date" />
                    <FormField
                        control={control}
                        id="payment-amount"
                        inputMode="decimal"
                        label="Amount"
                        min="0.01"
                        name="amount"
                        required
                        step="0.01"
                        type="number"
                    />
                    <FormField
                        as="select"
                        control={control}
                        id="payment-currency"
                        label="Currency"
                        name="currency"
                        required
                    >
                        <option value="">Select currency</option>
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                        <option value="GBP">GBP</option>
                    </FormField>
                </div>

                <FormField
                    as="select"
                    control={control}
                    id="payment-method"
                    label="Payment method"
                    name="method"
                    required
                >
                    <option value="card">Card</option>
                    <option value="bank_transfer">Bank transfer</option>
                </FormField>

                <div className="flex justify-end gap-2 border-t border-zinc-100 pt-5 dark:border-zinc-800">
                    <Button name="Cancel" variant="secondary" icon={null} type="button" onClick={onClose} />
                    <Button
                        name={getSubmitLabel(isSubmitting, Boolean(payment), "payment")}
                        icon={null}
                        type="submit"
                        disabled={isSubmitting}
                    />
                </div>
            </form>
        </Modal>
    );
}
