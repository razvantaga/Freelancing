import Icon from "./Icon";

/**
 * Explains how a statistical result was obtained and states that it is an estimate.
 */
export default function MethodNote({ method, description, assumptions = [], details = [], illustrative = false }) {
  return (
    <aside className="rounded-xl border border-border bg-surface-muted/60 p-5 text-sm">
      <div className="flex items-start gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
          <Icon name="insights" size={18} />
        </span>
        <div className="min-w-0 space-y-3">
          <div>
            <p className="font-semibold text-foreground">Metodă: {method}</p>
            {description && <p className="mt-1 text-muted">{description}</p>}
          </div>

          {details.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
              {details.map((detail) => (
                <div key={detail.label}>
                  <dt className="text-xs text-muted">{detail.label}</dt>
                  <dd className="font-medium tabular-nums text-foreground">{detail.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {assumptions.length > 0 && (
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted">Ipoteze</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-muted">
                {assumptions.map((assumption) => (
                  <li key={assumption}>{assumption}</li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-xs text-muted">
            Rezultatul este o estimare statistică pe baza istoricului tău, nu un sfat financiar.
            {illustrative && " Valorile afișate acum sunt ilustrative."}
          </p>
        </div>
      </div>
    </aside>
  );
}
