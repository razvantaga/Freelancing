import PageHeader from "../common/PageHeader";
import Button from "../UI/Button";

const inputClass =
    "h-11 w-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 text-sm text-zinc-700 dark:text-zinc-200 outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20";
const labelClass = "mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-200";

const notifications = [
    { id: "notify-paid", label: "Invoice paid", note: "When a client pays an invoice", checked: true },
    {
        id: "notify-overdue",
        label: "Invoice overdue",
        note: "The day after an invoice passes its due date",
        checked: true,
    },
    { id: "notify-failed", label: "Payment failed", note: "When a card payment is declined", checked: true },
    { id: "notify-weekly", label: "Weekly summary", note: "Every Monday morning", checked: false },
];

function SettingsSection({ id, title, description, children, footer }) {
    return (
        <section className="grid gap-4 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-8" aria-labelledby={id}>
            <div>
                <h2 id={id} className="text-sm font-semibold text-zinc-900 dark:text-white">
                    {title}
                </h2>
                <p className="mt-1 text-sm leading-5 text-zinc-500 dark:text-zinc-400">{description}</p>
            </div>
            <div className="overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
                <div className="p-5 sm:p-6">{children}</div>
                {footer && (
                    <div className="flex justify-end gap-2 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 px-5 py-3 sm:px-6">
                        {footer}
                    </div>
                )}
            </div>
        </section>
    );
}

function SaveButton() {
    return <Button name="Save changes" icon={null} className="h-9 px-4 text-sm font-medium shadow-xs" type="button" />;
}

export default function Settings() {
    return (
        <>
            <PageHeader title="Settings" subtitle="Your profile, business details and invoice defaults" />

            <div className="space-y-8 divide-y divide-zinc-200 dark:divide-zinc-800 [&>*:not(:first-child)]:pt-8">
                <SettingsSection
                    id="profile-h"
                    title="Profile"
                    description="How you appear to clients on invoices and emails."
                    footer={<SaveButton />}
                >
                    <div className="mb-5 flex items-center gap-4">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-500/20 text-base font-semibold text-orange-700 dark:text-orange-300">
                            AR
                        </span>
                        <div className="flex gap-2">
                            <Button
                                name="Change photo"
                                variant="secondary"
                                icon={null}
                                className="px-3 py-2 text-sm font-medium"
                                type="button"
                            />
                            <button
                                className="px-3 py-2 text-sm font-bold text-zinc-500 dark:text-zinc-400 transition hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-700 dark:hover:text-zinc-200"
                                type="button"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass} htmlFor="full-name">
                                Full name
                            </label>
                            <input className={inputClass} id="full-name" type="text" defaultValue="Alex Rivera" />
                        </div>
                        <div>
                            <label className={labelClass} htmlFor="email">
                                Email
                            </label>
                            <input className={inputClass} id="email" type="email" defaultValue="alex@folio.com" />
                        </div>
                    </div>
                </SettingsSection>

                <SettingsSection
                    id="business-h"
                    title="Business details"
                    description="Printed in the header of every invoice you send."
                    footer={<SaveButton />}
                >
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label className={labelClass} htmlFor="company">
                                Company name
                            </label>
                            <input className={inputClass} id="company" type="text" defaultValue="Folio Studio SRL" />
                        </div>
                        <div>
                            <label className={labelClass} htmlFor="vat">
                                VAT number
                            </label>
                            <input className={inputClass} id="vat" type="text" defaultValue="RO12345678" />
                        </div>
                        <div>
                            <label className={labelClass} htmlFor="country">
                                Country
                            </label>
                            <select className={inputClass} id="country" defaultValue="Romania">
                                <option>Romania</option>
                                <option>Germany</option>
                                <option>United Kingdom</option>
                            </select>
                        </div>
                        <div className="sm:col-span-2">
                            <label className={labelClass} htmlFor="address">
                                Address
                            </label>
                            <input
                                className={inputClass}
                                id="address"
                                type="text"
                                defaultValue="Str. Lipscani 12, Bucharest"
                            />
                        </div>
                    </div>
                </SettingsSection>

                <SettingsSection
                    id="defaults-h"
                    title="Invoice defaults"
                    description="Applied to new invoices. You can still change them per invoice."
                    footer={<SaveButton />}
                >
                    <div className="grid gap-5 sm:grid-cols-3">
                        <div>
                            <label className={labelClass} htmlFor="currency">
                                Currency
                            </label>
                            <select className={inputClass} id="currency" defaultValue="USD">
                                <option>USD</option>
                                <option>EUR</option>
                                <option>RON</option>
                            </select>
                        </div>
                        <div>
                            <label className={labelClass} htmlFor="terms">
                                Payment terms
                            </label>
                            <select className={inputClass} id="terms" defaultValue="14 days">
                                <option>7 days</option>
                                <option>14 days</option>
                                <option>30 days</option>
                            </select>
                        </div>
                        <div>
                            <label className={labelClass} htmlFor="tax-rate">
                                Tax set aside
                            </label>
                            <div className="relative">
                                <input
                                    className={`${inputClass} pr-8`}
                                    id="tax-rate"
                                    type="number"
                                    min="0"
                                    max="100"
                                    defaultValue="25"
                                />
                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-zinc-400 dark:text-zinc-500">
                                    %
                                </span>
                            </div>
                        </div>
                    </div>
                </SettingsSection>

                <SettingsSection id="notify-h" title="Notifications" description="Emails we send to alex@folio.com.">
                    <ul className="-my-3 divide-y divide-zinc-100 dark:divide-zinc-800">
                        {notifications.map((item) => (
                            <li className="flex items-center justify-between gap-4 py-3" key={item.id}>
                                <label className="min-w-0 cursor-pointer" htmlFor={item.id}>
                                    <span className="block text-sm font-medium text-zinc-800 dark:text-zinc-100">
                                        {item.label}
                                    </span>
                                    <span className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
                                        {item.note}
                                    </span>
                                </label>
                                <span className="relative inline-flex shrink-0">
                                    <input
                                        className="peer h-6 w-11 cursor-pointer appearance-none rounded-full bg-zinc-200 dark:bg-zinc-700 transition checked:bg-orange-600 dark:checked:bg-orange-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                                        id={item.id}
                                        type="checkbox"
                                        role="switch"
                                        defaultChecked={item.checked}
                                    />
                                    <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-xs transition peer-checked:translate-x-5" />
                                </span>
                            </li>
                        ))}
                    </ul>
                </SettingsSection>

                <SettingsSection id="danger-h" title="Danger zone" description="Permanent actions on your workspace.">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm font-medium text-zinc-800 dark:text-zinc-100">Delete workspace</p>
                            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                Removes all invoices, clients and payments. This cannot be undone.
                            </p>
                        </div>
                        <button
                            className="inline-flex h-9 shrink-0 items-center justify-center border border-rose-200 dark:border-rose-500/30 bg-white dark:bg-zinc-900 px-4 text-sm font-medium text-rose-600 dark:text-rose-400 transition hover:bg-rose-50 dark:hover:bg-rose-500/10"
                            type="button"
                        >
                            Delete workspace
                        </button>
                    </div>
                </SettingsSection>
            </div>
        </>
    );
}
