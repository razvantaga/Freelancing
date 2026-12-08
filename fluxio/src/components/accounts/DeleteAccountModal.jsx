"use client";

import Amount from "@/components/ui/Amount";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

/** Confirms deleting an account. An account that still has movements (`usageCount` > 0) cannot be deleted. */
export default function DeleteAccountModal({ account, balance, usageCount = 0, onConfirm, onClose }) {
  const blocked = usageCount > 0;

  return (
    <Modal
      open
      onClose={onClose}
      title={blocked ? "Contul nu poate fi șters" : "Ștergi contul?"}
      description={
        blocked
          ? `„${account.name}” are ${usageCount} ${usageCount === 1 ? "mișcare înregistrată" : "mișcări înregistrate"}. Mută-le sau șterge-le mai întâi.`
          : "Acțiunea nu poate fi anulată."
      }
      footer={
        blocked ? (
          <Button variant="secondary" onClick={onClose} autoFocus>
            Închide
          </Button>
        ) : (
          <>
            <Button variant="secondary" onClick={onClose} autoFocus>
              Anulează
            </Button>
            <Button variant="danger" onClick={onConfirm}>
              Șterge
            </Button>
          </>
        )
      }
    >
      <p className="text-sm text-muted">
        <span className="font-medium text-foreground">{account.name}</span> · sold{" "}
        <Amount value={balance} currency={account.currency ?? "RON"} className="font-medium text-foreground" />
      </p>
    </Modal>
  );
}
