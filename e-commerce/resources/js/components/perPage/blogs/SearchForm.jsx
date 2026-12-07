import FormField from '@/components/common/FormField';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import Input from '@/components/UI/Input';

export default function SearchForm({ value, onChange, onSubmit }) {
    return (
        <form onSubmit={onSubmit} role="search">
            <FormField
                id="blogSearch"
                label="Search articles"
                labelClassName="sr-only"
            >
                <div className="flex border border-brand/15 bg-white">
                    <Input
                        id="blogSearch"
                        type="search"
                        value={value}
                        onChange={(event) => onChange(event.target.value)}
                        placeholder="Search articles..."
                        className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-brand outline-none placeholder:text-brand-muted/60"
                    />

                    <Button
                        type="submit"
                        aria-label="Search articles"
                        className="flex w-12 shrink-0 items-center justify-center bg-brand text-white transition-colors hover:bg-brand/85"
                    >
                        <Icon name="search" size={19} />
                    </Button>
                </div>
            </FormField>
        </form>
    );
}
