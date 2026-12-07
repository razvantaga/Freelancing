import { useMemo, useState } from "react";
import { FiCommand, FiSearch } from "react-icons/fi";

const commands = [
    { id: "new-application", label: "Add application", description: "Create a job application", shortcut: "N", keywords: "new create job" },
    { id: "new-event", label: "Schedule interview", description: "Add an interview to the calendar", shortcut: "E", keywords: "calendar event interview" },
    { id: "search", label: "Search applications", description: "Focus the Board search field", shortcut: "/", keywords: "find filter" },
    { id: "applications", label: "Go to Board", description: "View your job application columns", shortcut: "1", keywords: "board jobs" },
    { id: "calendar", label: "Go to Calendar", description: "View scheduled interviews", shortcut: "2", keywords: "schedule dates" },
    { id: "undo", label: "Undo last change", description: "Restore the previous application data", shortcut: "Ctrl/Cmd+Z", keywords: "revert rollback" },
    { id: "shortcuts", label: "Show keyboard shortcuts", description: "View all keyboard shortcuts", shortcut: "?", keywords: "help keys" },
];

/**
 * CommandPalette Component - Searchable list of app commands (opened with Ctrl/Cmd + K)
 *
 * Props:
 * - canUndo: Whether the "Undo last change" command is shown
 * - onClose: Callback when the palette should close
 * - onRunCommand: Callback with the id of the chosen command (see the commands list above)
 */
export default function CommandPalette({ canUndo, onClose, onRunCommand }) {
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);
    const filteredCommands = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();
        const availableCommands = commands.filter(command => command.id !== "undo" || canUndo);

        if (!normalizedQuery) return availableCommands;

        return availableCommands.filter(command =>
            `${command.label} ${command.description} ${command.keywords}`
                .toLowerCase()
                .includes(normalizedQuery)
        );
    }, [canUndo, query]);

    function handleKeyDown(event) {
        if (event.key === "Escape") {
            event.preventDefault();
            onClose();
        } else if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex(index => filteredCommands.length
                ? (index + 1) % filteredCommands.length
                : 0);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex(index => filteredCommands.length
                ? (index - 1 + filteredCommands.length) % filteredCommands.length
                : 0);
        } else if (event.key === "Enter" && filteredCommands[activeIndex]) {
            event.preventDefault();
            onRunCommand(filteredCommands[activeIndex].id);
        }
    }

    function handleQueryChange(event) {
        setQuery(event.target.value);
        setActiveIndex(0);
    }

    return (
        <div
            className="overlay z-[60] flex items-start justify-center px-4 pt-[15vh]"
            onMouseDown={event => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="command-palette-title"
                className="w-full max-w-xl overflow-hidden rounded-xl bg-surface shadow-popover"
            >
                <h2 id="command-palette-title" className="sr-only">Command palette</h2>
                <div className="flex items-center gap-3 border-b border-line px-4">
                    <FiSearch size={16} className="shrink-0 text-ink-subdued" aria-hidden="true" />
                    <input
                        autoFocus
                        type="text"
                        value={query}
                        onChange={handleQueryChange}
                        onKeyDown={handleKeyDown}
                        placeholder="Search commands..."
                        aria-label="Search commands"
                        aria-controls="command-palette-list"
                        aria-activedescendant={filteredCommands[activeIndex]
                            ? `command-${filteredCommands[activeIndex].id}`
                            : undefined}
                        role="combobox"
                        aria-expanded="true"
                        aria-autocomplete="list"
                        className="h-12 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-subdued"
                    />
                    <kbd className="kbd">ESC</kbd>
                </div>

                <ul id="command-palette-list" role="listbox" className="max-h-[min(60vh,28rem)] overflow-y-auto p-1.5">
                    {filteredCommands.length ? filteredCommands.map((command, index) => (
                        <li
                            id={`command-${command.id}`}
                            key={command.id}
                            role="option"
                            aria-selected={index === activeIndex}
                            onMouseEnter={() => setActiveIndex(index)}
                            onMouseDown={event => event.preventDefault()}
                            onClick={() => onRunCommand(command.id)}
                            className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-ink ${index === activeIndex ? "bg-surface-active" : "hover:bg-surface-hover"}`}
                        >
                            <span className="flex min-w-0 items-center gap-3">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-active text-ink-subdued">
                                    <FiCommand size={14} aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                    <span className="block text-[13px] font-semibold">{command.label}</span>
                                    <span className="block truncate text-xs text-ink-subdued">{command.description}</span>
                                </span>
                            </span>
                            <kbd className="kbd shrink-0">{command.shortcut}</kbd>
                        </li>
                    )) : (
                        <li className="px-3 py-8 text-center text-[13px] text-ink-subdued">No matching commands.</li>
                    )}
                </ul>

                <div className="flex items-center gap-4 border-t border-line bg-surface-subdued px-4 py-2.5 text-[11px] text-ink-subdued">
                    <span><kbd className="font-mono">↑</kbd> <kbd className="font-mono">↓</kbd> to navigate</span>
                    <span><kbd className="font-mono">↵</kbd> to run</span>
                    <span><kbd className="font-mono">Esc</kbd> to close</span>
                </div>
            </section>
        </div>
    );
}
