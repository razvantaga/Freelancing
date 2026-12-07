import FormField from '@/components/common/FormField';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import Input from '@/components/UI/Input';

export default function Personalization({
    value,
    onChange,
    file,
    onFileChange,
}) {
    const maxChars = 30;
    const maxFileSize = 5 * 1024 * 1024;

    const handleFileChange = (event) => {
        const selectedFile = event.target.files?.[0];

        if (!selectedFile) {
            onFileChange(null);
            return;
        }

        if (!selectedFile.type.startsWith('image/')) {
            alert('Please select an image file.');
            event.target.value = '';
            return;
        }

        if (selectedFile.size > maxFileSize) {
            alert('The image must be smaller than 5 MB.');
            event.target.value = '';
            return;
        }

        onFileChange(selectedFile);
    };

    return (
        <section
            id="productCustomizer"
            className="mt-14 scroll-mt-8 border border-brand/10 bg-white p-6 sm:p-9"
        >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <Icon name="edit" size={19} />
                </span>

                <div>
                    <span className="text-xs font-medium tracking-[0.18em] text-brand-muted uppercase">
                        Make it yours
                    </span>
                    <h2 className="mt-1 font-display text-2xl text-brand sm:text-3xl">
                        Personalize your product
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-brand-muted">
                        Add a personal message or upload an image to make this
                        product truly yours.
                    </p>
                </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
                <div>
                    <FormField
                        id="personalizationText"
                        label="Your text"
                        labelClassName="mb-3 block text-sm font-medium text-brand"
                    >
                        <textarea
                            id="personalizationText"
                            value={value}
                            onChange={(event) =>
                                onChange(event.target.value.slice(0, maxChars))
                            }
                            maxLength={maxChars}
                            rows={3}
                            placeholder="Enter a name, message or short phrase..."
                            className="w-full resize-none border border-brand/15 bg-brand-background px-4 py-3 text-sm text-brand outline-none placeholder:text-brand-muted/60 focus:border-brand"
                        />
                    </FormField>

                    <p className="mt-2 text-right text-xs text-brand-muted">
                        {value.length}/{maxChars} characters
                    </p>

                    <FormField
                        id="personalizationFile"
                        label="Upload an image"
                        className="mt-7"
                        labelClassName="mb-3 block text-sm font-medium text-brand"
                    >
                        <Input
                            id="personalizationFile"
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="block w-full text-sm text-brand-muted file:mr-4 file:border-0 file:bg-brand-light file:px-4 file:py-3 file:text-xs file:font-medium file:text-brand hover:file:bg-brand/10"
                        />
                    </FormField>

                    <p className="mt-2 text-xs text-brand-muted">
                        JPG, PNG or other image formats. Maximum file size: 5
                        MB.
                    </p>

                    {file && (
                        <div className="mt-3 flex items-center justify-between gap-3 border border-brand/10 p-3">
                            <span className="truncate text-xs text-brand">
                                {file.name}
                            </span>

                            <Button
                                type="button"
                                onClick={() => onFileChange(null)}
                                className="shrink-0 text-brand-muted hover:text-brand"
                                aria-label="Remove uploaded image"
                            >
                                <Icon name="close" size={17} />
                            </Button>
                        </div>
                    )}
                </div>

                <div className="flex min-h-64 flex-col items-center justify-center bg-brand-background p-6 text-center">
                    <span className="text-xs tracking-[0.18em] text-brand-muted uppercase">
                        Text preview
                    </span>

                    <div className="mt-6 flex aspect-square w-full max-w-52 items-center justify-center border border-dashed border-brand/20 bg-white p-5">
                        <p className="font-display text-2xl break-words text-brand">
                            {value || 'Your text here'}
                        </p>
                    </div>

                    <p className="mt-4 text-xs leading-6 text-brand-muted">
                        This is a simple text preview, not a final production
                        proof. The actual placement and appearance may vary.
                    </p>
                </div>
            </div>
        </section>
    );
}
