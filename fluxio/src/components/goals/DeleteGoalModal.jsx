"use client";

import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

export default function DeleteGoalModal({ goal, onConfirm, onClose }) {
  return (
    <Modal
      open
      onClose={onClose}
      title="Ștergi obiectivul?"
      description="Banii strânși nu sunt afectați: obiectivul doar îi urmărea. Acțiunea nu poate fi anulată."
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
        <span className="font-medium text-foreground">{goal.name}</span> ·{" "}
        <Amount value={goal.saved} currency={goal.currency ?? "RON"} className="font-medium text-foreground" /> din{" "}
        <Amount value={goal.target} currency={goal.currency ?? "RON"} />
      </p>
    </Modal>
  );
}
