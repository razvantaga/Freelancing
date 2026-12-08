"use client";

import { useId, useState } from "react";
import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";

function validate(values, availableCategories) {
  const errors = {};
  const limit = Number(values.limit);

  if (!availableCategories.some((category) => category.id === values.categoryId)) errors.categoryId = "Alege o categorie.";

  if (values.limit === "" || Number.isNaN(limit)) errors.limit = "Introdu limita lunară.";
  else if (limit <= 0) errors.limit = "Limita trebuie să fie mai mare decât 0.";
  else if (limit > 10_000_000) errors.limit = "Suma este prea mare.";

  return errors;
}

// Suggested limits are rounded up to the next 10 so they read as a plan, not a measurement.
function roundSuggestion(value) {
  return Math.ceil(value / 10) * 10;
}

/**
 * Add or edit a monthly budget. Mount it only while it should be open.
 * `availableCategories`: expense categories that can take this budget (those without
 * one, plus the budget's own category when editing). `averages`: { [categoryId]: number }
 * with the recent monthly average, used as a suggestion.
 */
export default function BudgetFormModal({
  mode = "create",
  budget,
  defaultCategoryId = "",
  availableCategories,
  averages = {},
  averageMonths,
  onSubmit,
  onClose,
}) {
  const formId = useId();
  const [values, setValues] = useState(() => ({
    categoryId: budget?.categoryId ?? defaultCategoryId,
    limit: budget ? String(budget.limit) : "",
  }));
  const [errors, setErrors] = useState({});

  const average = averages[values.categoryId] ?? 0;
  const suggestion = average > 0 ? roundSuggestion(average) : null;
  const categoryOptions = availableCategories.map((category) => ({ value: category.id, label: category.name }));

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values, availableCategories);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({ categoryId: values.categoryId, limit: Math.round(Number(values.limit) * 100) / 100 });
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={mode === "edit" ? "Editează bugetul" : "Adaugă buget"}
      description="Limita se aplică în fiecare lună."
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
        <Select
          label="Categorie"
          placeholder={categoryOptions.length === 0 ? "Toate categoriile au deja buget" : "Alege categoria"}
          options={categoryOptions}
          value={values.categoryId}
          onChange={(event) => setValues((current) => ({ ...current, categoryId: event.target.value }))}
          error={errors.categoryId}
          disabled={mode === "edit"}
        />

        <div className="space-y-2">
          <Input
            label="Limită lunară (RON)"
            type="number"
            inputMode="decimal"
            min="0"
            step="10"
            placeholder="0"
            value={values.limit}
            onChange={(event) => setValues((current) => ({ ...current, limit: event.target.value }))}
            error={errors.limit}
            autoFocus={mode === "edit" || Boolean(defaultCategoryId)}
          />
          {suggestion !== null && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-surface-muted px-3 py-2 text-sm">
              <span className="text-muted">
                Media pe {averageMonths} luni: <Amount value={average} className="font-medium text-foreground" />
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setValues((current) => ({ ...current, limit: String(suggestion) }))}
              >
                Folosește {suggestion.toLocaleString("ro-RO")} RON
              </Button>
            </div>
          )}
        </div>
      </form>
    </Modal>
  );
}
