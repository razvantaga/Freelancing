import Icon from '@/components/UI/Icon';
import { SETTINGS_TABS } from '@/lib/adminData.jsx';

export default function SettingsNav({ activeSection, onSelect }) {
    return (
        <nav
            className="dash-sticky min-w-0 border border-brand/10 bg-white text-brand"
            aria-label="Settings sections"
        >
            <div
                className="divide-y divide-y-0 divide-brand/10 overflow-hidden border border-0 border-brand/10"
                role="tablist"
                aria-orientation="vertical"
            >
                {SETTINGS_TABS.map((tab) => (
                    <button
                        type="button"
                        className={`flex w-full items-center gap-4 px-4 py-3 text-left transition-colors py-3${activeSection === tab.id ? 'bg-brand text-white' : 'hover:bg-brand-light/30'}`}
                        id={`${tab.id}SettingsTab`}
                        role="tab"
                        aria-controls={`${tab.id}Settings`}
                        aria-selected={activeSection === tab.id}
                        onClick={() => onSelect(tab.id)}
                        key={tab.id}
                    >
                        <span
                            className={`inline-flex shrink-0 p-2 ${activeSection === tab.id ? 'bg-white/10 text-white' : 'bg-primary/10 text-brand'}`}
                        >
                            <Icon name={tab.icon} size={16} />
                        </span>
                        <span>
                            <span className="block font-semibold">
                                {tab.label}
                            </span>
                            <span className="block text-sm opacity-75">
                                {tab.description}
                            </span>
                        </span>
                    </button>
                ))}
            </div>
        </nav>
    );
}
