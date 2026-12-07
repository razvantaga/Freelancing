import { Link, useForm } from '@inertiajs/react';

import FormField from '@/components/common/FormField';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import Input from '@/components/UI/Input';
import StoreLayout from '@/layouts/StoreLayout';

export default function ErrorPage() {
    const { data, setData, get } = useForm({
        q: '',
    });

    const handleSearch = (event) => {
        event.preventDefault();

        if (!data.q.trim()) return;

        get('/search', {
            preserveState: true,
        });
    };

    return (
        <StoreLayout className="flex min-h-screen flex-col bg-brand-background text-brand">
            <main className="flex flex-1 items-center justify-center px-5 py-20 sm:px-8 lg:py-28">
                <section
                    aria-labelledby="notFoundTitle"
                    className="mx-auto w-full max-w-3xl text-center"
                >
                    <p className="font-display text-[120px] leading-none tracking-[-0.08em] text-brand/10 sm:text-[180px] lg:text-[220px]">
                        404
                    </p>

                    <div className="relative -mt-5 sm:-mt-8">
                        <p className="mb-4 text-[10px] tracking-[0.25em] text-brand-muted uppercase">
                            Something went wrong
                        </p>

                        <h1
                            id="notFoundTitle"
                            className="font-display text-3xl leading-tight text-brand sm:text-4xl lg:text-5xl"
                        >
                            Page not found
                        </h1>

                        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-brand-muted sm:text-base">
                            The page you are looking for has been moved, removed
                            or no longer exists. Let's help you find your way
                            back.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSearch}
                        role="search"
                        className="mx-auto mt-10 flex w-full max-w-md"
                    >
                        <FormField
                            id="notFoundSearch"
                            label="Search products"
                            labelClassName="sr-only"
                            className="flex min-w-0 flex-1"
                        >
                            <Input
                                id="notFoundSearch"
                                type="search"
                                name="q"
                                value={data.q}
                                onChange={(event) =>
                                    setData('q', event.target.value)
                                }
                                placeholder="Search products..."
                                required
                                className="min-w-0 flex-1 border border-brand/15 bg-white px-5 py-4 text-sm text-brand outline-none placeholder:text-brand-muted/60 focus:border-brand"
                            />
                        </FormField>

                        <Button
                            type="submit"
                            aria-label="Search"
                            className="flex w-14 shrink-0 items-center justify-center bg-brand text-white transition-colors hover:bg-brand/85"
                        >
                            <Icon name="search" size={20} />
                        </Button>
                    </form>

                    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                        <Link
                            href="/"
                            className="inline-flex items-center justify-center gap-3 bg-brand px-8 py-4 text-xs tracking-[0.14em] text-white uppercase transition-colors hover:bg-brand/85"
                        >
                            <Icon name="home" size={17} />
                            Back to home
                        </Link>

                        <Link
                            href="/shop"
                            className="inline-flex items-center justify-center gap-3 border border-brand/20 px-8 py-4 text-xs tracking-[0.14em] text-brand uppercase transition-colors hover:border-brand hover:bg-brand hover:text-white"
                        >
                            Browse the shop
                            <Icon name="arrow" size={17} />
                        </Link>
                    </div>

                    <p className="mt-12 text-xs tracking-wide text-brand-muted">
                        Need help?{' '}
                        <Link
                            href="/contact"
                            className="text-brand underline underline-offset-4 transition-colors hover:text-brand-muted"
                        >
                            Contact our team
                        </Link>
                    </p>
                </section>
            </main>
        </StoreLayout>
    );
}
