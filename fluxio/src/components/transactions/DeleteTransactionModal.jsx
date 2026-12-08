"use client";

import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

export default function DeleteTransactionModal({ transaction, categoryName, currency = "RON", onConfirm, onClose }) {
  return (
    <Modal
      open
      onClose={onClose}
      title="Ștergi tranzacția?"
      description="Acțiunea nu poate fi anulată."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} autoFocus>
            Anulează
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            Șterge
          </Button>
        </>
      }
    >
      <p className="text-sm text-muted">
        <span className="font-medium text-foreground">{transaction.note || categoryName || "Tranzacție"}</span>
        {categoryName && ` · ${categoryName}`} ·{" "}
        <Amount value={transaction.amount} currency={currency} type={transaction.type} signed className="font-medium" />
      </p>
    </Modal>
  );
}
