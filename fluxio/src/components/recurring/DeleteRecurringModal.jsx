"use client";

import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

export default function DeleteRecurringModal({ rule, categoryName, currency = "RON", onConfirm, onClose }) {
  return (
    <Modal
      open
      onClose={onClose}
      title="Ștergi recurența?"
      description="Tranzacțiile deja înregistrate rămân neschimbate. Acțiunea nu poate fi anulată."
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
        <span className="font-medium text-foreground">{rule.note || categoryName || "Recurență"}</span>
        {categoryName && ` · ${categoryName}`} ·{" "}
        <Amount value={rule.amount} currency={currency} type={rule.type} signed className="font-medium" />
      </p>
    </Modal>
  );
}
