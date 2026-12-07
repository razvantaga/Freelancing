// devide into components: AuthForm, PageHeader, Breadcrumb

import { usePage } from '@inertiajs/react';

import Breadcrumb from '@/components/common/Breadcrumb';
import PageHeader from '@/components/common/PageHeader';
import AuthForm from '@/components/perPage/acoount/AuthForm';
import StoreLayout from '@/layouts/StoreLayout';

export default function Login() {
    const { auth, status } = usePage().props;

    // Dacă utilizatorul este deja autentificat, nu are nevoie de login.
    // Redirecționarea reală este gestionată și în backend.
    return (
        <StoreLayout activePage="login">
            <main>
                <PageHeader
                    className="border-b border-brand/10"
                    containerClassName="mx-auto max-w-7xl px-5 pt-10 pb-12 md:px-8 md:pt-14 md:pb-16"
                    eyebrow="Your personal space"
                    eyebrowClassName="mb-4 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase"
                    title="Log in"
                    titleClassName="font-display text-4xl tracking-tight text-brand md:text-5xl lg:text-6xl"
                >
                    <Breadcrumb
                        page="Log in"
                        className="mb-8"
                        listClassName="flex items-center text-sm text-brand-muted"
                    />
                </PageHeader>

                <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
                    <div className="mx-auto max-w-md">
                        {status && (
                            <div
                                role="status"
                                className="mb-6 border border-green-200 bg-green-50 p-4 text-sm text-green-800"
                            >
                                {status}
                            </div>
                        )}

                        <AuthForm mode="login" />
                    </div>
                </section>
            </main>
        </StoreLayout>
    );
}
