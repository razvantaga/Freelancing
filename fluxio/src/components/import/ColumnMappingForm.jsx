import Select from "@/components/ui/Select";
import { DATE_FORMATS } from "@/lib/csv";

const fieldLabels = {
  date: { label: "Dată", required: true },
  amount: { label: "Sumă", required: true, hint: "Fără coloana Tip: sumele negative sunt cheltuieli." },
  type: { label: "Tip (venit / cheltuială)" },
  note: { label: "Descriere" },
  category: { label: "Categorie", hint: "Se potrivește după nume; altfel se folosește categoria implicită." },
  account: { label: "Cont", hint: "Se potrivește după nume; altfel se folosește contul implicit." },
};

const decimalOptions = [
  { value: ",", label: "Virgulă (1.234,56)" },
  { value: ".", label: "Punct (1,234.56)" },
];

/**
 * Maps file columns to transaction fields and sets the parsing options.
 * `mapping` values are column indexes (or "" for not imported); `sampleRow` shows example values.
 */
export default function ColumnMappingForm({ headers, sampleRow = [], mapping, options, categories, accounts, errors = {}, onMappingChange, onOptionsChange }) {
  const columnOptions = headers.map((header, index) => {
    const sample = String(sampleRow[index] ?? "").trim();
    return {
      value: String(index),
      label: `${header || `Coloana ${index + 1}`}${sample ? ` — ex. ${sample.length > 24 ? `${sample.slice(0, 24)}…` : sample}` : ""}`,
    };
  });
  const categoryOptions = (type) => categories.filter((category) => category.type === type).map((category) => ({ value: category.id, label: category.name }));
  const accountOptions = accounts.map((account) => ({ value: account.id, label: `${account.name} (${account.currency})` }));

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-sm font-semibold text-foreground">Coloane</h3>
        <p className="mt-1 text-sm text-muted">Alege din ce coloană a fișierului vine fiecare câmp. Data și suma sunt obligatorii.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(fieldLabels).map(([field, config]) => (
            <Select
              key={field}
              label={`${config.label}${config.required ? " *" : ""}`}
              placeholder={config.required ? "Alege coloana" : "Nu importa"}
              options={columnOptions}
              value={String(mapping[field])}
              onChange={(event) => onMappingChange(field, event.target.value === "" ? "" : Number(event.target.value))}
              error={errors[field]}
              hint={config.hint}
            />
          ))}
        </div>
      </section>

      <section className="border-t border-border pt-6">
        <h3 className="text-sm font-semibold text-foreground">Format și valori implicite</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Select
            label="Format dată"
            options={DATE_FORMATS.map((format) => ({ value: format, label: format }))}
            value={options.dateFormat}
            onChange={(event) => onOptionsChange({ dateFormat: event.target.value })}
          />
          <Select label="Separator zecimal" options={decimalOptions} value={options.decimal} onChange={(event) => onOptionsChange({ decimal: event.target.value })} />
          <Select
            label="Cont implicit"
            options={accountOptions}
            value={options.defaultAccountId}
            onChange={(event) => onOptionsChange({ defaultAccountId: event.target.value })}
          />
          <Select
            label="Categorie implicită · cheltuieli"
            options={categoryOptions("expense")}
            value={options.defaultCategoryIds.expense}
            onChange={(event) => onOptionsChange({ defaultCategoryIds: { ...options.defaultCategoryIds, expense: event.target.value } })}
          />
          <Select
            label="Categorie implicită · venituri"
            options={categoryOptions("income")}
            value={options.defaultCategoryIds.income}
            onChange={(event) => onOptionsChange({ defaultCategoryIds: { ...options.defaultCategoryIds, income: event.target.value } })}
          />
        </div>
      </section>
    </div>
  );
}
