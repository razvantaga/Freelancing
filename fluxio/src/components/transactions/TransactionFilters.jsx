import Button from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";

const typeOptions = [
  { value: "income", label: "Venituri" },
  { value: "expense", label: "Cheltuieli" },
];

export default function TransactionFilters({ filters, errors, categories, accounts, periodLabel, hasActiveFilters, onChange, onReset }) {
  const categoryOptions = categories
    .filter((category) => !filters.type || category.type === filters.type)
    .map((category) => ({ value: category.id, label: category.name }));
  const accountOptions = accounts.map((account) => ({ value: account.id, label: `${account.name} (${account.currency})` }));

  function update(field) {
    return (event) => onChange({ [field]: event.target.value });
  }

  function handleTypeChange(event) {
    const type = event.target.value;
    const category = categories.find((item) => item.id === filters.categoryId);
    // Drop a selected category that does not belong to the new type.
    onChange({ type, categoryId: category && type && category.type !== type ? "" : filters.categoryId });
  }

  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Icon name="filter" size={16} className="text-muted" />
          Filtre
        </div>
        <Button variant="ghost" size="sm" onClick={onReset} disabled={!hasActiveFilters}>
          Resetează
        </Button>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Input
          className="sm:col-span-2"
          label="Caută"
          type="search"
          placeholder="Notă sau etichetă, ex. #vacanță"
          value={filters.search}
          onChange={update("search")}
        />
        <Select label="Tip" placeholder="Toate" options={typeOptions} value={filters.type} onChange={handleTypeChange} />
        <Select label="Categorie" placeholder="Toate" options={categoryOptions} value={filters.categoryId} onChange={update("categoryId")} />
        <Select label="Cont" placeholder="Toate" options={accountOptions} value={filters.accountId} onChange={update("accountId")} />
        <Input
          label="De la"
          type="date"
          value={filters.dateFrom}
          onChange={update("dateFrom")}
          hint={!filters.dateFrom && !filters.dateTo ? `Implicit: ${periodLabel}` : undefined}
        />
        <Input label="Până la" type="date" value={filters.dateTo} onChange={update("dateTo")} error={errors.date} />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Sumă min." type="number" inputMode="decimal" min="0" step="0.01" value={filters.minAmount} onChange={update("minAmount")} />
          <Input
            label="Sumă max."
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={filters.maxAmount}
            onChange={update("maxAmount")}
            error={errors.amount}
          />
        </div>
      </div>
    </Card>
  );
}
