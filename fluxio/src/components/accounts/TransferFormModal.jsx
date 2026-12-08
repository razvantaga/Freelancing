"use client";

import { useId, useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function validateAmount(value, label) {
  const amount = Number(value);
  if (value === "" || Number.isNaN(amount)) return `Introdu ${label}.`;
  if (amount <= 0) return "Suma trebuie să fie mai mare decât 0.";
  if (amount > 10_000_000) return "Suma este prea mare.";
  return null;
}

function validate(values, from, to) {
  const errors = {};

  if (!from) errors.fromAccountId = "Alege contul din care trimiți.";
  if (!to) errors.toAccountId = "Alege contul în care primești.";
  else if (from && from.id === to.id) errors.toAccountId = "Alege un cont diferit de cel sursă.";

  const amountError = validateAmount(values.amount, "suma");
  if (amountError) errors.amount = amountError;

  if (from && to && from.currency !== to.currency) {
    const receivedError = validateAmount(values.toAmount, "suma primită");
    if (receivedError) errors.toAmount = receivedError;
  }

  if (!DATE_KEY_PATTERN.test(values.date)) errors.date = "Alege o dată validă.";
  if (values.note.length > 80) errors.note = "Nota poate avea cel mult 80 de caractere.";

  return errors;
}

/** Move money between two accounts. Mount it only while it should be open. */
export default function TransferFormModal({ accounts, defaultDate, onSubmit, onClose }) {
  const formId = useId();
  const [values, setValues] = useState(() => ({
    fromAccountId: accounts[0]?.id ?? "",
    toAccountId: accounts[1]?.id ?? "",
    amount: "",
    toAmount: "",
    date: defaultDate ?? "",
    note: "",
  }));
  const [errors, setErrors] = useState({});

  const from = accounts.find((account) => account.id === values.fromAccountId);
  const to = accounts.find((account) => account.id === values.toAccountId);
  const crossCurrency = Boolean(from && to && from.currency !== to.currency);
  const accountOptions = accounts.map((account) => ({ value: account.id, label: `${account.name} (${account.currency})` }));

  function update(field) {
    return (event) => setValues((current) => ({ ...current, [field]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values, from, to);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const amount = Math.round(Number(values.amount) * 100) / 100;
    onSubmit({
      date: values.date,
      fromAccountId: from.id,
      toAccountId: to.id,
      amount,
      toAmount: crossCurrency ? Math.round(Number(values.toAmount) * 100) / 100 : amount,
      note: values.note.trim(),
    });
  }

  return (
    <Modal
      open
      onClose={onClose}
      title="Transfer între conturi"
      description="Transferul nu apare ca venit sau cheltuială în rapoarte."
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Anulează
          </Button>
          <Button type="submit" form={formId}>
            Transferă
          </Button>
        </>
      }
    >
      <form id={formId} noValidate onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="Din contul" options={accountOptions} value={values.fromAccountId} onChange={update("fromAccountId")} error={errors.fromAccountId} />
          <Select label="În contul" options={accountOptions} value={values.toAccountId} onChange={update("toAccountId")} error={errors.toAccountId} />
          <Input
            label={from ? `Sumă trimisă (${from.currency})` : "Sumă trimisă"}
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
          {crossCurrency ? (
            <Input
              label={`Sumă primită (${to.currency})`}
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              placeholder="0,00"
              value={values.toAmount}
              onChange={update("toAmount")}
              error={errors.toAmount}
              hint="Monedele diferă: introdu suma care a ajuns în cont."
            />
          ) : (
            <Input label="Dată" type="date" value={values.date} onChange={update("date")} error={errors.date} />
          )}
          {crossCurrency && <Input label="Dată" type="date" value={values.date} onChange={update("date")} error={errors.date} />}
        </div>

        <Input label="Notă" placeholder="ex. Economii lunare" value={values.note} onChange={update("note")} error={errors.note} maxLength={80} />
      </form>
    </Modal>
  );
}
