export function Table({ className = "", children }) {
  return (
    <div className="relative overflow-x-auto">
      <table className={`w-full border-collapse text-sm ${className}`}>{children}</table>
    </div>
  );
}

export function TableHead({ children }) {
  return <thead className="border-b border-border bg-surface-muted/60">{children}</thead>;
}

export function TableBody({ children }) {
  return <tbody className="divide-y divide-border">{children}</tbody>;
}

export function TableRow({ className = "", children, ...props }) {
  return (
    <tr className={`transition-colors hover:bg-surface-muted/50 ${className}`} {...props}>
      {children}
    </tr>
  );
}

export function TableHeader({ align = "left", className = "", children }) {
  return (
    <th
      scope="col"
      className={`px-5 py-3 text-xs font-medium uppercase tracking-wide text-muted ${align === "right" ? "text-right" : "text-left"} ${className}`}
    >
      {children}
    </th>
  );
}

export function TableCell({ align = "left", className = "", children }) {
  return (
    <td className={`px-5 py-3 text-foreground ${align === "right" ? "text-right" : "text-left"} ${className}`}>
      {children}
    </td>
  );
}

export function TableEmpty({ colSpan, children }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-5 py-10 text-center text-sm text-muted">
        {children}
      </td>
    </tr>
  );
}
