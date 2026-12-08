"use client";

import { useId, useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";

const typeOptions = [
  { value: "expense", label: "Cheltuială" },
  { value: "income", label: "Venit" },
];

function parseTags(text) {
  return [
    ...new Set(
      text
        .split(/[\s,]+/)
        .map((tag) => tag.trim())
        .filter(Boolean)
        .map((tag) => (tag.startsWith("#") ? tag : `#${tag}`).toLowerCase())
    ),
  ];
}

function validate(values, categories) {
  const errors = {};
  const amount = Number(values.amount);

  if (values.amount === "" || Number.isNaN(amount)) errors.amount = "Introdu o sumă.";
  else if (amount <= 0) errors.amount = "Suma trebuie să fie mai mare decât 0.";
  else if (amount > 10_000_000) errors.amount = "Suma este prea mare.";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) errors.date = "Alege o dată validă.";

  const category = categories.find((item) => item.id === values.categoryId);
  if (!category) errors.categoryId = "Alege o categorie.";
  else if (category.type !== values.type) errors.categoryId = "Categoria nu corespunde tipului ales.";

  if (!values.accountId) errors.accountId = "Alege un cont.";
  if (values.note.length > 120) errors.note = "Nota poate avea cel mult 120 de caractere.";

  return errors;
}

/**
 * Add or edit a transaction. Mount it only while it should be open: the form state
 * is initialised from `transaction` once, on mount.
 */
export default function TransactionFormModal({ mode = "create", transaction, categories, accounts, defaultDate, onSubmit, onClose }) {
  const formId = useId();
  const [values, setValues] = useState(() => ({
    type: transaction?.type ?? "expense",
    amount: transaction ? String(transaction.amount) : "",
    date: transaction?.date ?? defaultDate ?? "",
    categoryId: transaction?.categoryId ?? "",
    accountId: transaction?.accountId ?? accounts[0]?.id ?? "",
    note: transaction?.note ?? "",
    tags: transaction?.tags?.join(" ") ?? "",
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
      type: values.type,
      amount: Math.round(Number(values.amount) * 100) / 100,
      date: values.date,
      categoryId: values.categoryId,
      accountId: values.accountId,
      note: values.note.trim(),
      tags: parseTags(values.tags),
    });
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={mode === "edit" ? "Editează tranzacția" : "Adaugă tranzacție"}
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
            autoFocus
          />
          <Input label="Dată" type="date" value={values.date} onChange={update("date")} error={errors.date} />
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

        <Input label="Notă" placeholder="ex. Kaufland" value={values.note} onChange={update("note")} error={errors.note} maxLength={120} />
        <Input
          label="Etichete"
          placeholder="ex. #vacanță #pfa"
          value={values.tags}
          onChange={update("tags")}
          hint="Separate prin spațiu sau virgulă."
        />
      </form>
    </Modal>
  );
}
