import { EditorContent, useEditor, useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect, useRef, useState } from 'react';

const contentClass =
    'min-h-40 px-3 py-2 text-brand outline-none [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-brand/20 [&_blockquote]:pl-3 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_li]:mb-1 [&_ol]:mb-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_ul]:mb-2 [&_ul]:list-disc [&_ul]:pl-5';

function ToolbarButton({ label, title, isActive = false, disabled, onClick }) {
    return (
        <button
            type="button"
            className={
                'inline-flex min-w-8 items-center justify-center px-2 py-1 text-xs font-medium transition-colors hover:bg-brand-light/60 disabled:pointer-events-none disabled:opacity-40 ' +
                (isActive ? 'bg-brand-light text-brand' : 'text-brand-muted')
            }
            title={title}
            aria-label={title}
            aria-pressed={isActive}
            disabled={disabled}
            onClick={onClick}
        >
            {label}
        </button>
    );
}

// Rich text field with a formatting toolbar and an HTML source view.
// The HTML is submitted through a hidden input named `name`; onChange(html)
// is optional, for forms that keep their values in state.
// defaultValue is read on mount only: change the component key to reload it.
export default function RichTextEditor({
    id,
    name,
    labelId,
    defaultValue = '',
    placeholder = '',
    invalid = false,
    describedBy,
    onChange,
}) {
    const [html, setHtml] = useState(defaultValue ?? '');
    const [isSourceMode, setIsSourceMode] = useState(false);
    const onChangeRef = useRef(onChange);

    // Keep the latest onChange; the editor callbacks are created once.
    useEffect(() => {
        onChangeRef.current = onChange;
    }, [onChange]);

    const updateHtml = (value) => {
        setHtml(value);
        onChangeRef.current?.(value);
    };

    const attributes = {
        id,
        class: contentClass,
        role: 'textbox',
        'aria-multiline': 'true',
        'aria-invalid': invalid ? 'true' : 'false',
        ...(labelId ? { 'aria-labelledby': labelId } : {}),
        ...(describedBy ? { 'aria-describedby': describedBy } : {}),
    };

    const editor = useEditor({
        extensions: [StarterKit.configure({ link: { openOnClick: false } })],
        content: defaultValue ?? '',
        // The app also renders on the server, so the editor mounts on the client.
        immediatelyRender: false,
        editorProps: { attributes },
        onUpdate: ({ editor: currentEditor }) =>
            updateHtml(currentEditor.isEmpty ? '' : currentEditor.getHTML()),
    });

    // Keep error state and descriptions in sync on the editable element.
    useEffect(() => {
        editor?.setOptions({ editorProps: { attributes } });
    }, [editor, invalid, describedBy]);

    const state = useEditorState({
        editor,
        selector: ({ editor: currentEditor }) =>
            currentEditor
                ? {
                      isEmpty: currentEditor.isEmpty,
                      isBold: currentEditor.isActive('bold'),
                      isItalic: currentEditor.isActive('italic'),
                      isUnderline: currentEditor.isActive('underline'),
                      isStrike: currentEditor.isActive('strike'),
                      isHeading2: currentEditor.isActive('heading', {
                          level: 2,
                      }),
                      isHeading3: currentEditor.isActive('heading', {
                          level: 3,
                      }),
                      isBulletList: currentEditor.isActive('bulletList'),
                      isOrderedList: currentEditor.isActive('orderedList'),
                      isBlockquote: currentEditor.isActive('blockquote'),
                      isLink: currentEditor.isActive('link'),
                      canUndo: currentEditor.can().undo(),
                      canRedo: currentEditor.can().redo(),
                  }
                : null,
    });

    const run = (command) => command(editor.chain().focus()).run();

    function handleLink() {
        const previousUrl = editor.getAttributes('link').href ?? '';
        const url = window.prompt(
            'Link URL (leave empty to remove)',
            previousUrl,
        );

        // Cancelled prompt: keep the current link untouched.
        if (url === null) {
            return;
        }

        if (url.trim() === '') {
            run((chain) => chain.extendMarkRange('link').unsetLink());
            return;
        }

        run((chain) =>
            chain.extendMarkRange('link').setLink({ href: url.trim() }),
        );
    }

    function toggleSourceMode() {
        if (isSourceMode) {
            // Load the edited HTML back; tags the editor does not support are dropped.
            editor.commands.setContent(html, { emitUpdate: false });
            updateHtml(editor.isEmpty ? '' : editor.getHTML());
        }

        setIsSourceMode((current) => !current);
    }

    const toolbarDisabled = !editor || isSourceMode;

    const buttons = [
        {
            label: 'B',
            title: 'Bold',
            active: 'isBold',
            command: (chain) => chain.toggleBold(),
        },
        {
            label: 'I',
            title: 'Italic',
            active: 'isItalic',
            command: (chain) => chain.toggleItalic(),
        },
        {
            label: 'U',
            title: 'Underline',
            active: 'isUnderline',
            command: (chain) => chain.toggleUnderline(),
        },
        {
            label: 'S',
            title: 'Strikethrough',
            active: 'isStrike',
            command: (chain) => chain.toggleStrike(),
        },
        {
            label: 'H2',
            title: 'Heading 2',
            active: 'isHeading2',
            command: (chain) => chain.toggleHeading({ level: 2 }),
        },
        {
            label: 'H3',
            title: 'Heading 3',
            active: 'isHeading3',
            command: (chain) => chain.toggleHeading({ level: 3 }),
        },
        {
            label: '• List',
            title: 'Bullet list',
            active: 'isBulletList',
            command: (chain) => chain.toggleBulletList(),
        },
        {
            label: '1. List',
            title: 'Numbered list',
            active: 'isOrderedList',
            command: (chain) => chain.toggleOrderedList(),
        },
        {
            label: 'Quote',
            title: 'Quote',
            active: 'isBlockquote',
            command: (chain) => chain.toggleBlockquote(),
        },
    ];

    return (
        <div className="border border-brand/15 bg-white focus-within:border-brand">
            <div
                className="flex flex-wrap items-center gap-1 border-b border-brand/10 px-2 py-1.5"
                role="toolbar"
                aria-label="Formatting"
            >
                {buttons.map((button) => (
                    <ToolbarButton
                        key={button.title}
                        label={button.label}
                        title={button.title}
                        isActive={Boolean(state?.[button.active])}
                        disabled={toolbarDisabled}
                        onClick={() => run(button.command)}
                    />
                ))}
                <ToolbarButton
                    label="Link"
                    title="Link"
                    isActive={Boolean(state?.isLink)}
                    disabled={toolbarDisabled}
                    onClick={handleLink}
                />
                <ToolbarButton
                    label="Undo"
                    title="Undo"
                    disabled={toolbarDisabled || !state?.canUndo}
                    onClick={() => run((chain) => chain.undo())}
                />
                <ToolbarButton
                    label="Redo"
                    title="Redo"
                    disabled={toolbarDisabled || !state?.canRedo}
                    onClick={() => run((chain) => chain.redo())}
                />
                <span className="ml-auto">
                    <ToolbarButton
                        label="Source"
                        title="Edit HTML source"
                        isActive={isSourceMode}
                        disabled={!editor}
                        onClick={toggleSourceMode}
                    />
                </span>
            </div>

            {isSourceMode ? (
                <textarea
                    className="block min-h-40 w-full px-3 py-2 font-mono text-sm text-brand outline-none"
                    value={html}
                    onChange={(event) => updateHtml(event.target.value)}
                    aria-label="HTML source"
                    spellCheck="false"
                />
            ) : (
                <div className="relative">
                    {state?.isEmpty && placeholder && (
                        <p className="pointer-events-none absolute top-2 left-3 text-brand-muted/50">
                            {placeholder}
                        </p>
                    )}
                    <EditorContent editor={editor} />
                </div>
            )}

            <input type="hidden" name={name} value={html} />
        </div>
    );
}
