"use client";

import { useId, useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";

export const accountTypeOptions = [
  { value: "bank", label: "Cont bancar" },
  { value: "cash", label: "Numerar" },
  { value: "meal", label: "Bonuri de masă" },
  { value: "savings", label: "Economii" },
];

export const currencyOptions = [
  { value: "RON", label: "RON — leu" },
  { value: "EUR", label: "EUR — euro" },
  { value: "USD", label: "USD — dolar american" },
];

const colorOptions = [
  { value: "#4f46e5", label: "Indigo" },
  { value: "#0ea5e9", label: "Albastru" },
  { value: "#10b981", label: "Verde" },
  { value: "#f97316", label: "Portocaliu" },
  { value: "#ec4899", label: "Roz" },
  { value: "#a855f7", label: "Mov" },
  { value: "#eab308", label: "Galben" },
  { value: "#64748b", label: "Gri" },
];

function validate(values, accounts, currentId) {
  const errors = {};
  const name = values.name.trim();
  const balance = Number(values.initialBalance);

  if (!name) errors.name = "Introdu un nume.";
  else if (name.length > 40) errors.name = "Numele poate avea cel mult 40 de caractere.";
  else if (accounts.some((account) => account.id !== currentId && account.name.toLowerCase() === name.toLowerCase())) {
    errors.name = "Există deja un cont cu acest nume.";
  }

  if (!accountTypeOptions.some((option) => option.value === values.type)) errors.type = "Alege tipul contului.";
  if (!currencyOptions.some((option) => option.value === values.currency)) errors.currency = "Alege moneda.";

  if (values.initialBalance === "" || Number.isNaN(balance)) errors.initialBalance = "Introdu soldul inițial (poate fi 0).";
  else if (Math.abs(balance) > 100_000_000) errors.initialBalance = "Suma este prea mare.";

  return errors;
}

/**
 * Add or edit an account. Mount it only while it should be open: the form state is
 * initialised from `account` once, on mount. `currencyLocked` keeps the currency of an
 * account that already has movements, since its history is stored in that currency.
 */
export default function AccountFormModal({ mode = "create", account, accounts, currencyLocked = false, onSubmit, onClose }) {
  const formId = useId();
  const [values, setValues] = useState(() => ({
    name: account?.name ?? "",
    type: account?.type ?? "bank",
    currency: account?.currency ?? "RON",
    initialBalance: account ? String(account.initialBalance) : "0",
    color: account?.color ?? colorOptions[0].value,
  }));
  const [errors, setErrors] = useState({});

  function update(field) {
    return (event) => setValues((current) => ({ ...current, [field]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values, accounts, account?.id);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      name: values.name.trim(),
      type: values.type,
      currency: values.currency,
      initialBalance: Math.round(Number(values.initialBalance) * 100) / 100,
      color: values.color,
    });
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={mode === "edit" ? "Editează contul" : "Adaugă cont"}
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
        <Input label="Nume" placeholder="ex. Card salariu" value={values.name} onChange={update("name")} error={errors.name} maxLength={40} autoFocus />

        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="Tip" options={accountTypeOptions} value={values.type} onChange={update("type")} error={errors.type} />
          <Select
            label="Monedă"
            options={currencyOptions}
            value={values.currency}
            onChange={update("currency")}
            error={errors.currency}
            disabled={currencyLocked}
            hint={currencyLocked ? "Nu se poate schimba: contul are deja mișcări." : undefined}
          />
          <Input
            label="Sold inițial"
            type="number"
            inputMode="decimal"
            step="0.01"
            value={values.initialBalance}
            onChange={update("initialBalance")}
            error={errors.initialBalance}
            hint="Soldul de la care pornesc calculele."
            className="sm:col-span-2"
          />
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-foreground">Culoare</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {colorOptions.map((option) => (
              <label key={option.value} className="relative cursor-pointer" title={option.label}>
                <input
                  type="radio"
                  name={`${formId}-color`}
                  value={option.value}
                  checked={values.color === option.value}
                  onChange={update("color")}
                  className="peer sr-only"
                  aria-label={option.label}
                />
                <span
                  className="block size-8 rounded-full ring-offset-2 ring-offset-surface peer-checked:ring-2 peer-checked:ring-foreground peer-focus-visible:ring-4 peer-focus-visible:ring-ring"
                  style={{ backgroundColor: option.value }}
                />
              </label>
            ))}
          </div>
        </fieldset>
      </form>
    </Modal>
  );
}
