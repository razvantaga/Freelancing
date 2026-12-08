"use client";

import { useId, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

const MB = 1024 * 1024;

/**
 * Drag & drop area with a file picker. Validates extension and size before calling
 * `onFile(file)`; problems are reported through `onError(message)`.
 */
export default function FileDropzone({ accept = ".csv", maxSizeMb = 2, disabled = false, onFile, onError }) {
  const inputId = useId();
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const extensions = accept.split(",").map((item) => item.trim().toLowerCase());

  function handleFiles(fileList) {
    const file = fileList?.[0];
    if (!file) return;

    const name = file.name.toLowerCase();
    if (!extensions.some((extension) => name.endsWith(extension))) {
      onError(`Format neacceptat. Alege un fișier ${extensions.join(", ")}.`);
    } else if (file.size === 0) {
      onError("Fișierul este gol.");
    } else if (file.size > maxSizeMb * MB) {
      onError(`Fișierul depășește ${maxSizeMb} MB.`);
    } else {
      onFile(file);
    }
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    if (!disabled) handleFiles(event.dataTransfer.files);
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`flex flex-col items-center gap-3 rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
        isDragging ? "border-primary bg-primary-soft" : "border-border bg-surface-muted/40"
      } ${disabled ? "opacity-50" : ""}`}
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-primary-soft text-primary">
        <Icon name="import" size={22} />
      </span>
      <div>
        <p className="font-medium text-foreground">Trage fișierul aici</p>
        <p className="mt-1 text-sm text-muted">
          sau alege-l din calculator · {extensions.join(", ")} · maximum {maxSizeMb} MB
        </p>
      </div>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        disabled={disabled}
        className="sr-only"
        onChange={(event) => {
          handleFiles(event.target.files);
          // Reset so picking the same file again still triggers a change.
          event.target.value = "";
        }}
      />
      <Button variant="secondary" disabled={disabled} onClick={() => inputRef.current?.click()}>
        Alege fișier
      </Button>
    </div>
  );
}
