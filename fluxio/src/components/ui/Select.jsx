import { useId } from "react";

/**
 * Native select styled like <Input>. `options`: { value, label }[].
 * `placeholder` adds a first empty option (value "").
 */
export default function Select({ label, hint, error, id, options = [], placeholder, className = "", ...props }) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const messageId = `${selectId}-message`;
  const message = error || hint;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <select
        id={selectId}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={`h-10 rounded-lg border bg-surface px-3 text-sm text-foreground transition-colors focus:outline-none focus:ring-4 focus:ring-ring disabled:opacity-50 ${error ? "border-expense" : "border-border focus:border-primary"}`}
        {...props}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {message && (
        <p id={messageId} className={`text-xs ${error ? "text-expense" : "text-muted"}`}>
          {message}
        </p>
      )}
    </div>
  );
}
