"use client";

import { useId, useState } from "react";
import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import { getGoalProgress } from "@/lib/finance";

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const colorOptions = [
  { value: "#10b981", label: "Verde" },
  { value: "#0ea5e9", label: "Albastru" },
  { value: "#6366f1", label: "Indigo" },
  { value: "#a855f7", label: "Mov" },
  { value: "#ec4899", label: "Roz" },
  { value: "#f97316", label: "Portocaliu" },
  { value: "#eab308", label: "Galben" },
  { value: "#64748b", label: "Gri" },
];

function validateMoney(value, { required, allowZero }) {
  const number = Number(value);
  if (value === "") return required ? "Introdu o sumă." : null;
  if (Number.isNaN(number)) return "Introdu o sumă validă.";
  if (number < 0 || (!allowZero && number === 0)) return allowZero ? "Suma nu poate fi negativă." : "Suma trebuie să fie mai mare decât 0.";
  if (number > 100_000_000) return "Suma este prea mare.";
  return null;
}

function validate(values, todayKey, mode) {
  const errors = {};
  const name = values.name.trim();

  if (!name) errors.name = "Introdu un nume.";
  else if (name.length > 40) errors.name = "Numele poate avea cel mult 40 de caractere.";

  const targetError = validateMoney(values.target, { required: true, allowZero: false });
  if (targetError) errors.target = targetError;
  const savedError = validateMoney(values.saved, { required: true, allowZero: true });
  if (savedError) errors.saved = savedError;
  const contributionError = validateMoney(values.monthlyContribution, { required: true, allowZero: true });
  if (contributionError) errors.monthlyContribution = contributionError;

  if (!DATE_KEY_PATTERN.test(values.deadline)) errors.deadline = "Alege o dată validă.";
  // An existing goal may keep a past deadline so it can be reviewed; a new one must look ahead.
  else if (mode === "create" && todayKey && values.deadline <= todayKey) errors.deadline = "Termenul trebuie să fie în viitor.";

  return errors;
}

/**
 * Add or edit a savings goal. Mount it only while it should be open: the form state
 * is initialised from `goal` once, on mount.
 */
export default function GoalFormModal({ mode = "create", goal, todayKey, onSubmit, onClose }) {
  const formId = useId();
  const [values, setValues] = useState(() => ({
    name: goal?.name ?? "",
    target: goal ? String(goal.target) : "",
    saved: goal ? String(goal.saved) : "0",
    deadline: goal?.deadline ?? "",
    monthlyContribution: goal ? String(goal.monthlyContribution) : "",
    color: goal?.color ?? colorOptions[0].value,
  }));
  const [errors, setErrors] = useState({});

  const preview =
    Number(values.target) > 0 && DATE_KEY_PATTERN.test(values.deadline)
      ? getGoalProgress(
          { target: values.target, saved: values.saved, deadline: values.deadline, monthlyContribution: values.monthlyContribution },
          todayKey
        )
      : null;

  const swatches = colorOptions.some((option) => option.value === values.color)
    ? colorOptions
    : [{ value: values.color, label: "Culoarea actuală" }, ...colorOptions];

  function update(field) {
    return (event) => setValues((current) => ({ ...current, [field]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values, todayKey, mode);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const round = (value) => Math.round(Number(value) * 100) / 100;
    onSubmit({
      name: values.name.trim(),
      target: round(values.target),
      saved: round(values.saved),
      deadline: values.deadline,
      monthlyContribution: round(values.monthlyContribution),
      color: values.color,
    });
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={mode === "edit" ? "Editează obiectivul" : "Adaugă obiectiv"}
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
        <Input label="Nume" placeholder="ex. Mașină nouă" value={values.name} onChange={update("name")} error={errors.name} maxLength={40} autoFocus />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Sumă țintă (RON)" type="number" inputMode="decimal" min="0" step="10" value={values.target} onChange={update("target")} error={errors.target} />
          <Input label="Strâns deja (RON)" type="number" inputMode="decimal" min="0" step="10" value={values.saved} onChange={update("saved")} error={errors.saved} />
          <Input label="Termen" type="date" value={values.deadline} onChange={update("deadline")} error={errors.deadline} />
          <Input
            label="Contribuție lunară (RON)"
            type="number"
            inputMode="decimal"
            min="0"
            step="10"
            value={values.monthlyContribution}
            onChange={update("monthlyContribution")}
            error={errors.monthlyContribution}
          />
        </div>

        {preview && preview.status !== "completed" && preview.requiredMonthly !== null && (
          <p
            className={`rounded-lg px-3 py-2 text-sm ${preview.status === "onTrack" ? "bg-income-soft text-income" : "bg-warning-soft text-warning"}`}
          >
            Ca să atingi ținta, ai nevoie de <Amount value={preview.requiredMonthly} className="font-semibold" /> pe lună, timp de{" "}
            {preview.monthsLeft} {preview.monthsLeft === 1 ? "lună" : "luni"}.
          </p>
        )}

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
