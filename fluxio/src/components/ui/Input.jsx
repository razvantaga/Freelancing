import { useId } from "react";

export default function Input({ label, hint, error, id, className = "", ...props }) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error || hint;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={`h-10 rounded-lg border bg-surface px-3 text-sm text-foreground placeholder:text-muted transition-colors focus:outline-none focus:ring-4 focus:ring-ring disabled:opacity-50 ${error ? "border-expense" : "border-border focus:border-primary"}`}
        {...props}
      />
      {message && (
        <p id={messageId} className={`text-xs ${error ? "text-expense" : "text-muted"}`}>
          {message}
        </p>
      )}
    </div>
  );
}
