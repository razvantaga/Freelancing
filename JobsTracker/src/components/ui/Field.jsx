/**
 * Field Component - Label + control + hint + error, used in every form
 *
 * Props:
 * - id: Id of the control inside (links the label to it)
 * - label: Label text
 * - hint: Optional helper text under the control
 * - error: Optional validation message under the control
 * - children: The input, select or textarea
 */
export default function Field({ id, label, hint, error, children }) {
    return (
        <div>
            <label htmlFor={id} className="field-label">{label}</label>
            {children}
            {hint && (<div className="mt-1 text-xs text-ink-subdued">{hint}</div>)}
            {error && (<div className="field-error">{error}</div>)}
        </div>
    );
}
