"use client";

import { useId, useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";

export const frequencyOptions = [
  { value: "weekly", label: "Săptămânal" },
  { value: "monthly", label: "Lunar" },
  { value: "yearly", label: "Anual" },
];

const typeOptions = [
  { value: "expense", label: "Cheltuială" },
  { value: "income", label: "Venit" },
];

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function validate(values, categories) {
  const errors = {};
  const amount = Number(values.amount);

  if (!values.note.trim()) errors.note = "Introdu o denumire.";
  else if (values.note.length > 60) errors.note = "Denumirea poate avea cel mult 60 de caractere.";

  if (values.amount === "" || Number.isNaN(amount)) errors.amount = "Introdu o sumă.";
  else if (amount <= 0) errors.amount = "Suma trebuie să fie mai mare decât 0.";
  else if (amount > 10_000_000) errors.amount = "Suma este prea mare.";

  if (!frequencyOptions.some((option) => option.value === values.frequency)) errors.frequency = "Alege frecvența.";

  if (!DATE_KEY_PATTERN.test(values.startDate)) errors.startDate = "Alege o dată validă.";
  if (values.endDate && !DATE_KEY_PATTERN.test(values.endDate)) errors.endDate = "Alege o dată validă.";
  else if (values.endDate && !errors.startDate && values.endDate < values.startDate) {
    errors.endDate = "Trebuie să fie după prima scadență.";
  }

  const category = categories.find((item) => item.id === values.categoryId);
  if (!category) errors.categoryId = "Alege o categorie.";
  else if (category.type !== values.type) errors.categoryId = "Categoria nu corespunde tipului ales.";

  if (!values.accountId) errors.accountId = "Alege un cont.";

  return errors;
}

/**
 * Add or edit a recurring rule. Mount it only while it should be open: the form state
 * is initialised from `rule` once, on mount.
 */
export default function RecurringFormModal({ mode = "create", rule, categories, accounts, defaultDate, onSubmit, onClose }) {
  const formId = useId();
  const [values, setValues] = useState(() => ({
    note: rule?.note ?? "",
    type: rule?.type ?? "expense",
    amount: rule ? String(rule.amount) : "",
    variable: rule?.variable ?? false,
    frequency: rule?.frequency ?? "monthly",
    startDate: rule?.startDate ?? defaultDate ?? "",
    endDate: rule?.endDate ?? "",
    categoryId: rule?.categoryId ?? "",
    accountId: rule?.accountId ?? accounts[0]?.id ?? "",
  }));
  const [errors, setErrors] = useState({});

  const categoryOptions = categories
    .filter((category) => category.type === values.type)
    .map((category) => ({ value: category.id, label: category.name }));
  const accountOptions = accounts.map((account) => ({ value: account.id, label: `${account.name} (${account.currency})` }));

  function update(field) {
    return (event) => setValues((current) => ({ ...current, [field]: event.target.value }));
  }

  function handleTypeChange(type) {
    setValues((current) => {
      const category = categories.find((item) => item.id === current.categoryId);
      return { ...current, type, categoryId: category?.type === type ? current.categoryId : "" };
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values, categories);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      note: values.note.trim(),
      type: values.type,
      amount: Math.round(Number(values.amount) * 100) / 100,
      variable: values.variable,
      frequency: values.frequency,
      startDate: values.startDate,
      endDate: values.endDate || null,
      categoryId: values.categoryId,
      accountId: values.accountId,
    });
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={mode === "edit" ? "Editează recurența" : "Adaugă recurență"}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Anulează
          </Button>
          <Button type="submit" form={formId}>
            {mode === "edit" ? "Salvează" : "Adaugă"}
          </Button>
        </>
      }
    >
      <form id={formId} noValidate onSubmit={handleSubmit} className="space-y-4">
        <div role="radiogroup" aria-label="Tip" className="grid grid-cols-2 rounded-lg bg-surface-muted p-1">
          {typeOptions.map((option) => {
            const selected = values.type === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => handleTypeChange(option.value)}
                className={`rounded-md py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring ${
                  selected
                    ? `bg-surface shadow-card ${option.value === "income" ? "text-income" : "text-expense"}`
                    : "text-muted hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <Input
          label="Denumire"
          placeholder="ex. Chirie"
          value={values.note}
          onChange={update("note")}
          error={errors.note}
          maxLength={60}
          autoFocus
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Sumă"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="0,00"
            value={values.amount}
            onChange={update("amount")}
            error={errors.amount}
          />
          <Select
            label="Frecvență"
            options={frequencyOptions}
            value={values.frequency}
            onChange={update("frequency")}
            error={errors.frequency}
          />
          <Input label="Prima scadență" type="date" value={values.startDate} onChange={update("startDate")} error={errors.startDate} />
          <Input
            label="Se încheie la"
            type="date"
            value={values.endDate}
            onChange={update("endDate")}
            error={errors.endDate}
            hint="Opțional. Gol = fără dată de final."
          />
          <Select
            label="Categorie"
            placeholder="Alege categoria"
            options={categoryOptions}
            value={values.categoryId}
            onChange={update("categoryId")}
            error={errors.categoryId}
          />
          <Select label="Cont" options={accountOptions} value={values.accountId} onChange={update("accountId")} error={errors.accountId} />
        </div>

        <label className="flex items-start gap-3 text-sm text-foreground">
          <input
            type="checkbox"
            checked={values.variable}
            onChange={(event) => setValues((current) => ({ ...current, variable: event.target.checked }))}
            className="mt-0.5 size-4 rounded border-border accent-primary"
          />
          <span>
            Sumă variabilă
            <span className="block text-xs text-muted">Suma introdusă e o estimare, de exemplu pentru facturi.</span>
          </span>
        </label>
      </form>
    </Modal>
  );
}
