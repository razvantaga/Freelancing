"use client";

import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

export default function ResetDataModal({ onConfirm, onClose }) {
  return (
    <Modal
      open
      onClose={onClose}
      title="Resetezi datele demo?"
      description="Setările de pe această pagină revin la valorile inițiale. Tema și modul de confidențialitate rămân neschimbate."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} autoFocus>
            Anulează
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            Resetează
          </Button>
        </>
      }
    >
      <p className="text-sm text-muted">
        În acest șablon, tranzacțiile, conturile și celelalte date vin din fișierele JSON ale aplicației și nu sunt modificate. Schimbările făcute pe
        alte pagini dispar oricum la reîncărcare.
      </p>
    </Modal>
  );
}
