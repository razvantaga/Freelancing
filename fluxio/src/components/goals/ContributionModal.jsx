"use client";

import { useId, useState } from "react";
import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";

const directionOptions = [
  { value: "deposit", label: "Adaug" },
  { value: "withdraw", label: "Retrag" },
];

/** Add money to a goal or take some out. Mount it only while it should be open. */
export default function ContributionModal({ goal, onSubmit, onClose }) {
  const formId = useId();
  const currency = goal.currency ?? "RON";
  const [direction, setDirection] = useState("deposit");
  const [amount, setAmount] = useState(() => (goal.monthlyContribution ? String(goal.monthlyContribution) : ""));
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const value = Number(amount);
    let message = "";
    if (amount === "" || Number.isNaN(value)) message = "Introdu o sumă.";
    else if (value <= 0) message = "Suma trebuie să fie mai mare decât 0.";
    else if (value > 10_000_000) message = "Suma este prea mare.";
    else if (direction === "withdraw" && value > goal.saved) message = "Nu poți retrage mai mult decât ai strâns.";
    setError(message);
    if (message) return;

    const rounded = Math.round(value * 100) / 100;
    onSubmit(direction === "deposit" ? rounded : -rounded);
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={goal.name}
      description={
        <>
          Strâns: <Amount value={goal.saved} currency={currency} /> din <Amount value={goal.target} currency={currency} />
        </>
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Anulează
          </Button>
          <Button type="submit" form={formId}>
            {direction === "deposit" ? "Adaugă" : "Retrage"}
          </Button>
        </>
      }
    >
      <form id={formId} noValidate onSubmit={handleSubmit} className="space-y-4">
        <div role="radiogroup" aria-label="Operație" className="grid grid-cols-2 rounded-lg bg-surface-muted p-1">
          {directionOptions.map((option) => {
            const selected = direction === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setDirection(option.value)}
                className={`rounded-md py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring ${
                  selected
                    ? `bg-surface shadow-card ${option.value === "deposit" ? "text-income" : "text-expense"}`
                    : "text-muted hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <Input
          label={`Sumă (${currency})`}
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          error={error}
          autoFocus
        />
      </form>
    </Modal>
  );
}
