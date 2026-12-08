"use client";

import { useId, useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";

export const categoryTypeOptions = [
  { value: "expense", label: "Cheltuială" },
  { value: "income", label: "Venit" },
];

const colorOptions = [
  { value: "#6366f1", label: "Indigo" },
  { value: "#0ea5e9", label: "Albastru" },
  { value: "#06b6d4", label: "Cyan" },
  { value: "#14b8a6", label: "Turcoaz" },
  { value: "#10b981", label: "Verde" },
  { value: "#22c55e", label: "Verde deschis" },
  { value: "#eab308", label: "Galben" },
  { value: "#f97316", label: "Portocaliu" },
  { value: "#ef4444", label: "Roșu" },
  { value: "#ec4899", label: "Roz" },
  { value: "#a855f7", label: "Mov" },
  { value: "#64748b", label: "Gri" },
];

function validate(values, categories, currentId) {
  const errors = {};
  const name = values.name.trim();

  if (!name) errors.name = "Introdu un nume.";
  else if (name.length > 30) errors.name = "Numele poate avea cel mult 30 de caractere.";
  else if (
    categories.some(
      (category) => category.id !== currentId && category.type === values.type && category.name.toLowerCase() === name.toLowerCase()
    )
  ) {
    errors.name = "Există deja o categorie cu acest nume.";
  }

  if (!categoryTypeOptions.some((option) => option.value === values.type)) errors.type = "Alege tipul.";
  if (!values.color) errors.color = "Alege o culoare.";

  return errors;
}

/**
 * Add or edit a category. Mount it only while it should be open: the form state is
 * initialised from `category` once, on mount. `typeLocked` keeps the type of a category
 * that already has transactions, so their income/expense meaning does not change.
 */
export default function CategoryFormModal({ mode = "create", category, categories, defaultType = "expense", typeLocked = false, onSubmit, onClose }) {
  const formId = useId();
  const [values, setValues] = useState(() => ({
    name: category?.name ?? "",
    type: category?.type ?? defaultType,
    color: category?.color ?? colorOptions[0].value,
  }));
  const [errors, setErrors] = useState({});

  // Keep a colour from the data that is not in the palette selectable.
  const swatches = colorOptions.some((option) => option.value === values.color)
    ? colorOptions
    : [{ value: values.color, label: "Culoarea actuală" }, ...colorOptions];

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values, categories, category?.id);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({ name: values.name.trim(), type: values.type, color: values.color });
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={mode === "edit" ? "Editează categoria" : "Adaugă categorie"}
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
        <div>
          <div role="radiogroup" aria-label="Tip" className="grid grid-cols-2 rounded-lg bg-surface-muted p-1">
            {categoryTypeOptions.map((option) => {
              const selected = values.type === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={typeLocked && !selected}
                  onClick={() => setValues((current) => ({ ...current, type: option.value }))}
                  className={`rounded-md py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${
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
          {typeLocked && <p className="mt-1.5 text-xs text-muted">Tipul nu se poate schimba: categoria are deja tranzacții.</p>}
        </div>

        <Input
          label="Nume"
          placeholder="ex. Educație"
          value={values.name}
          onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
          error={errors.name}
          maxLength={30}
          autoFocus
        />

        <fieldset>
          <legend className="text-sm font-medium text-foreground">Culoare</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {swatches.map((option) => (
              <label key={option.value} className="relative cursor-pointer" title={option.label}>
                <input
                  type="radio"
                  name={`${formId}-color`}
                  value={option.value}
                  checked={values.color === option.value}
                  onChange={(event) => setValues((current) => ({ ...current, color: event.target.value }))}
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
          {errors.color && <p className="mt-1.5 text-xs text-expense">{errors.color}</p>}
        </fieldset>
      </form>
    </Modal>
  );
}
