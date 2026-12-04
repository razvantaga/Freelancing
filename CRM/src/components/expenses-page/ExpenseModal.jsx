import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import FormField from "../UI/FormField";
import ModalHeading from "../common/ModalHeading";
import Modal from "../common/Modal";
import Button from "../UI/Button";
import { isValidDate, getSubmitLabel } from "../../utils/helpers";
import { expenseCategories } from "../../utils/sharedConstants";

export default function ExpenseModal({ onClose, onSaveExpense, expense }) {
    const schemaExpenses = z.object({
        category: z
            .string()
            .min(1, "Category is required")
            .refine(
                (category) => expenseCategories.some((option) => option.value === category),
                "Please select a valid category",
            ),
        service: z.string().min(1, "Service is required"),
        description: z.string().min(1, "Description is required"),
        date: z.string().refine(isValidDate, "Please enter a valid payment date"),
        amount: z
            .string()
            .trim()
            .regex(/^\d+(?:\.\d{1,2})?$/, "Enter a valid amount with up to 2 decimal places")
            .refine((amount) => Number(amount) > 0, "Amount must be greater than zero"),
        currency: z.string().trim().min(1, "Currency is required"),
    });

    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm({
        defaultValues: {
            category: expense?.category ?? "",
            service: expense?.service ?? "",
            description: expense?.description ?? "",
            date: expense?.date ?? "",
            amount: expense ? String(expense.amount) : "",
            currency: expense?.currency ?? "USD",
        },
        resolver: zodResolver(schemaExpenses),
        mode: "onTouched",
    });

    return (
        <Modal labelledBy="expense-modal-title" onClose={onClose}>
            <ModalHeading
                id="expense-modal-title"
                title={expense ? "Edit expense" : "Add new expense"}
                subtitle={expense ? "Update the expense details." : "Add an expense for your company."}
            />

            <form className="space-y-4 p-6" noValidate onSubmit={handleSubmit(onSaveExpense)}>
                <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                        as="select"
                        control={control}
                        id="expense-category"
                        label="Category"
                        name="category"
                        required
                    >
                        <option value="">Select a category</option>
                        {expenseCategories.map((category) => (
                            <option key={category.value} value={category.value}>
                                {category.label}
                            </option>
                        ))}
                    </FormField>
                    <FormField control={control} id="expense-service" label="Service" name="service" required />
                </div>

                <FormField control={control} id="expense-description" label="Description" name="description" required />

                <div className="grid gap-4 sm:grid-cols-3">
                    <FormField control={control} id="expense-date" label="Date" name="date" required type="date" />
                    <FormField
                        control={control}
                        id="expense-amount"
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
                        id="expense-currency"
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

                <div className="flex justify-end gap-2 border-t border-zinc-100 pt-5 dark:border-zinc-800">
                    <Button name="Cancel" variant="secondary" icon={null} type="button" onClick={onClose} />
                    <Button
                        name={getSubmitLabel(isSubmitting, Boolean(expense), "expense")}
                        icon={null}
                        type="submit"
                        disabled={isSubmitting}
                    />
                </div>
            </form>
        </Modal>
    );
}
