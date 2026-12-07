export default function FilterSection({ title, children }) {
    return (
        <fieldset className="border-b border-brand/10 py-6 first:pt-0">
            <legend className="mb-4 text-sm font-semibold text-brand">
                {title}
            </legend>
            {children}
        </fieldset>
    );
}
