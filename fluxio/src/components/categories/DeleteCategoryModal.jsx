"use client";

import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

function describeUsage(usage) {
  const parts = [];
  if (usage.transactions) parts.push(`${usage.transactions} ${usage.transactions === 1 ? "tranzacție" : "tranzacții"}`);
  if (usage.budgets) parts.push(`${usage.budgets} ${usage.budgets === 1 ? "buget" : "bugete"}`);
  if (usage.recurring) parts.push(`${usage.recurring} ${usage.recurring === 1 ? "recurență" : "recurențe"}`);
  return parts.join(", ");
}

/** Confirms deleting a category. A category still used anywhere cannot be deleted. */
export default function DeleteCategoryModal({ category, usage = {}, onConfirm, onClose }) {
  const usageText = describeUsage(usage);
  const blocked = usageText !== "";

  return (
    <Modal
      open
      onClose={onClose}
      title={blocked ? "Categoria nu poate fi ștearsă" : "Ștergi categoria?"}
      description={
        blocked ? `„${category.name}” este folosită în: ${usageText}. Mută-le în altă categorie mai întâi.` : "Acțiunea nu poate fi anulată."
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
      <p className="flex items-center gap-2 text-sm font-medium text-foreground">
        <span className="size-2.5 rounded-full" style={{ backgroundColor: category.color ?? "#94a3b8" }} />
        {category.name}
      </p>
    </Modal>
  );
}
