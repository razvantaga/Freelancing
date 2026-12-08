"use client";

import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

export default function DeleteBudgetModal({ budget, categoryName, onConfirm, onClose }) {
  return (
    <Modal
      open
      onClose={onClose}
      title="Ștergi bugetul?"
      description="Tranzacțiile din categorie rămân neschimbate. Acțiunea nu poate fi anulată."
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
        <span className="font-medium text-foreground">{categoryName ?? "Buget"}</span> · limită{" "}
        <Amount value={budget.limit} currency={budget.currency ?? "RON"} className="font-medium text-foreground" /> pe lună
      </p>
    </Modal>
  );
}
