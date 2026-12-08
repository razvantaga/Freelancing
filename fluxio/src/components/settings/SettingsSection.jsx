import { useId } from "react";
import { Card, CardHeader } from "@/components/ui/Card";

/** A titled group of settings. `id` lets the section menu link to it. */
export function SettingsSection({ id, title, description, children }) {
  return (
    <Card id={id} className="scroll-mt-24">
      <CardHeader title={title} description={description} />
      <div className="mt-4 divide-y divide-border border-t border-border">{children}</div>
    </Card>
  );
}

/**
 * One setting: label and explanation on the left, the control on the right (stacked on mobile).
 * `children` is a function receiving the label id, so a control can use aria-labelledby.
 */
export function SettingRow({ label, description, children }) {
  const labelId = useId();

  return (
    <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0">
        <p id={labelId} className="text-sm font-medium text-foreground">
          {label}
        </p>
        {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
      </div>
      <div className="shrink-0 sm:w-64 sm:text-right">{typeof children === "function" ? children(labelId) : children}</div>
    </div>
  );
}
