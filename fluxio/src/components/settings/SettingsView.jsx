"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Switch from "@/components/ui/Switch";
import { usePrivacy } from "@/components/providers/PrivacyProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { SettingRow, SettingsSection } from "./SettingsSection";
import ResetDataModal from "./ResetDataModal";

const sections = [
  { id: "appearance", label: "Aspect" },
  { id: "regional", label: "Regional" },
  { id: "rates", label: "Cursuri valutare" },
  { id: "notifications", label: "Notificări" },
  { id: "data", label: "Date" },
];

const themeOptions = [
  { value: "light", label: "Luminoasă" },
  { value: "dark", label: "Întunecată" },
];

const currencyOptions = [
  { value: "RON", label: "RON — leu" },
  { value: "EUR", label: "EUR — euro" },
  { value: "USD", label: "USD — dolar american" },
];

const dateFormatOptions = [
  { value: "DD.MM.YYYY", label: "31.12.2026" },
  { value: "D MMM YYYY", label: "31 dec. 2026" },
  { value: "YYYY-MM-DD", label: "2026-12-31" },
];

const weekStartOptions = [
  { value: "monday", label: "Luni" },
  { value: "sunday", label: "Duminică" },
];

const languageOptions = [
  { value: "ro", label: "Română" },
  { value: "en", label: "English (în curând)" },
];

// Template defaults; the exchange rates are illustrative, not live.
const defaultSettings = {
  currency: "RON",
  dateFormat: "D MMM YYYY",
  weekStart: "monday",
  language: "ro",
  rates: { EUR: "4.97", USD: "4.58" },
  budgetAlert: true,
  budgetThreshold: "80",
  recurringReminder: true,
  reminderDays: "3",
  monthlyReport: false,
};

function validate(settings) {
  const errors = {};

  for (const currency of Object.keys(settings.rates)) {
    const rate = Number(settings.rates[currency]);
    if (settings.rates[currency] === "" || Number.isNaN(rate)) errors[`rate${currency}`] = "Introdu un curs.";
    else if (rate <= 0 || rate > 100) errors[`rate${currency}`] = "Cursul trebuie să fie între 0 și 100.";
  }

  const threshold = Number(settings.budgetThreshold);
  if (settings.budgetAlert && (!Number.isInteger(threshold) || threshold < 50 || threshold > 100)) {
    errors.budgetThreshold = "Alege un prag între 50 și 100%.";
  }

  const days = Number(settings.reminderDays);
  if (settings.recurringReminder && (!Number.isInteger(days) || days < 1 || days > 30)) {
    errors.reminderDays = "Alege între 1 și 30 de zile.";
  }

  return errors;
}

export default function SettingsView() {
  const { theme, setTheme } = useTheme();
  const { isPrivate, setPrivate } = usePrivacy();
  // Template only: apart from theme and privacy, settings live in memory and are lost on reload.
  const [saved, setSaved] = useState(defaultSettings);
  const [draft, setDraft] = useState(defaultSettings);
  const [errors, setErrors] = useState({});
  const [resetOpen, setResetOpen] = useState(false);
  const [status, setStatus] = useState("");

  const isDirty = JSON.stringify(draft) !== JSON.stringify(saved);

  function update(partial) {
    setDraft((current) => ({ ...current, ...partial }));
    setStatus("");
  }

  function handleSave() {
    const nextErrors = validate(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("Corectează câmpurile marcate înainte de salvare.");
      return;
    }
    setSaved(draft);
    setStatus("Setările au fost salvate.");
  }

  function handleCancel() {
    setDraft(saved);
    setErrors({});
    setStatus("Modificările au fost anulate.");
  }

  function handleReset() {
    setSaved(defaultSettings);
    setDraft(defaultSettings);
    setErrors({});
    setResetOpen(false);
    setStatus("Setările au revenit la valorile inițiale.");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Setări</h2>
        <p className="mt-1 text-sm text-muted">Preferințele aplicației. Tema și modul de confidențialitate se aplică imediat.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[12rem_minmax(0,1fr)]">
        <nav aria-label="Secțiuni setări" className="lg:sticky lg:top-24 lg:self-start">
          <ul className="flex gap-1 overflow-x-auto lg:flex-col">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="block whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-6">
          <SettingsSection id="appearance" title="Aspect" description="Se salvează imediat în acest browser.">
            <SettingRow label="Temă" description="Poți schimba tema și din bara de sus.">
              {(labelId) => (
                <div role="radiogroup" aria-labelledby={labelId} className="inline-grid w-full grid-cols-2 rounded-lg bg-surface-muted p-1 sm:w-auto">
                  {themeOptions.map((option) => {
                    const selected = theme === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setTheme(option.value)}
                        className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring ${
                          selected ? "bg-surface text-foreground shadow-card" : "text-muted hover:text-foreground"
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </SettingRow>
            <SettingRow label="Mod confidențialitate" description="Ascunde sumele pe toate paginile, de exemplu când îți privește cineva ecranul.">
              {(labelId) => <Switch checked={isPrivate} onChange={setPrivate} aria-labelledby={labelId} />}
            </SettingRow>
          </SettingsSection>

          <SettingsSection id="regional" title="Regional" description="Cum sunt afișate sumele și datele.">
            <SettingRow label="Monedă principală" description="Totalurile și rapoartele sunt calculate în această monedă.">
              {(labelId) => (
                <Select aria-labelledby={labelId} options={currencyOptions} value={draft.currency} onChange={(event) => update({ currency: event.target.value })} />
              )}
            </SettingRow>
            <SettingRow label="Format dată">
              {(labelId) => (
                <Select aria-labelledby={labelId} options={dateFormatOptions} value={draft.dateFormat} onChange={(event) => update({ dateFormat: event.target.value })} />
              )}
            </SettingRow>
            <SettingRow label="Prima zi a săptămânii">
              {(labelId) => (
                <Select aria-labelledby={labelId} options={weekStartOptions} value={draft.weekStart} onChange={(event) => update({ weekStart: event.target.value })} />
              )}
            </SettingRow>
            <SettingRow label="Limbă">
              {(labelId) => (
                <Select aria-labelledby={labelId} options={languageOptions} value={draft.language} onChange={(event) => update({ language: event.target.value })} disabled />
              )}
            </SettingRow>
          </SettingsSection>

          <SettingsSection id="rates" title="Cursuri valutare" description="Folosite pentru a aduna conturile în monede diferite. Introduse manual.">
            {Object.keys(draft.rates).map((currency) => (
              <SettingRow key={currency} label={`1 ${currency} = ? RON`} description={currency === "EUR" ? "Contul de economii este în EUR." : undefined}>
                {(labelId) => (
                  <Input
                    aria-labelledby={labelId}
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.0001"
                    value={draft.rates[currency]}
                    onChange={(event) => update({ rates: { ...draft.rates, [currency]: event.target.value } })}
                    error={errors[`rate${currency}`]}
                  />
                )}
              </SettingRow>
            ))}
          </SettingsSection>

          <SettingsSection id="notifications" title="Notificări" description="Alerte afișate în aplicație și, opțional, pe email.">
            <SettingRow label="Alertă de buget" description="Te anunță când o categorie se apropie de limită.">
              {(labelId) => <Switch checked={draft.budgetAlert} onChange={(value) => update({ budgetAlert: value })} aria-labelledby={labelId} />}
            </SettingRow>
            {draft.budgetAlert && (
              <SettingRow label="Prag alertă (%)" description="Procentul din buget la care primești alerta.">
                {(labelId) => (
                  <Input
                    aria-labelledby={labelId}
                    type="number"
                    min="50"
                    max="100"
                    step="5"
                    value={draft.budgetThreshold}
                    onChange={(event) => update({ budgetThreshold: event.target.value })}
                    error={errors.budgetThreshold}
                  />
                )}
              </SettingRow>
            )}
            <SettingRow label="Scadențe recurente" description="Aviz înainte de o plată sau încasare recurentă.">
              {(labelId) => <Switch checked={draft.recurringReminder} onChange={(value) => update({ recurringReminder: value })} aria-labelledby={labelId} />}
            </SettingRow>
            {draft.recurringReminder && (
              <SettingRow label="Cu câte zile înainte">
                {(labelId) => (
                  <Input
                    aria-labelledby={labelId}
                    type="number"
                    min="1"
                    max="30"
                    value={draft.reminderDays}
                    onChange={(event) => update({ reminderDays: event.target.value })}
                    error={errors.reminderDays}
                  />
                )}
              </SettingRow>
            )}
            <SettingRow label="Raport lunar pe email" description="Un rezumat al lunii încheiate, pe 1 ale lunii.">
              {(labelId) => <Switch checked={draft.monthlyReport} onChange={(value) => update({ monthlyReport: value })} aria-labelledby={labelId} />}
            </SettingRow>
          </SettingsSection>

          <SettingsSection id="data" title="Date" description="Exportul și resetarea datelor.">
            <SettingRow label="Exportă toate datele" description="Tranzacții, conturi, categorii, bugete și obiective, într-o arhivă.">
              <Button variant="secondary" icon="download" disabled title="Disponibil în modulul de import/export">
                Exportă
              </Button>
            </SettingRow>
            <SettingRow label="Resetează datele demo" description="Readuce setările de pe această pagină la valorile inițiale.">
              <Button variant="danger" onClick={() => setResetOpen(true)}>
                Resetează
              </Button>
            </SettingRow>
          </SettingsSection>
        </div>
      </div>

      <p aria-live="polite" className={status && !isDirty ? "text-sm text-muted" : "sr-only"}>
        {status}
      </p>

      {isDirty && (
        <div className="sticky bottom-4 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface px-5 py-3 shadow-card">
          <p className="text-sm text-muted">{status || "Ai modificări nesalvate."}</p>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={handleCancel}>
              Anulează
            </Button>
            <Button onClick={handleSave}>Salvează</Button>
          </div>
        </div>
      )}

      {resetOpen && <ResetDataModal onConfirm={handleReset} onClose={() => setResetOpen(false)} />}
    </div>
  );
}
