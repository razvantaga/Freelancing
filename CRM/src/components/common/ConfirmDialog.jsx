import { useId } from "react";
import Modal from "./Modal";
import Button from "../UI/Button";

export default function ConfirmDialog({ title, description, confirmLabel = "Delete", onConfirm, onCancel }) {
    const titleId = useId();
    const descriptionId = useId();

    return (
        <Modal
            role="alertdialog"
            labelledBy={titleId}
            describedBy={descriptionId}
            onClose={onCancel}
            className="max-w-md p-6"
        >
            <h2 id={titleId} className="text-xl font-bold text-zinc-900 dark:text-white">
                {title}
            </h2>
            <p id={descriptionId} className="mt-2 text-sm leading-5 text-zinc-600 dark:text-zinc-300">
                {description}
            </p>
            <div className="mt-6 flex justify-end gap-2">
                <Button
                    name="Cancel"
                    variant="secondary"
                    icon={null}
                    type="button"
                    autoFocus
                    onClick={() => onCancel?.()}
                />
                <Button name={confirmLabel} variant="danger" icon={null} type="button" onClick={() => onConfirm?.()} />
            </div>
        </Modal>
    );
}
