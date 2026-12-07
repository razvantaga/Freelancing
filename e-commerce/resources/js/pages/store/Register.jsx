// devide into components: AuthForm

import Breadcrumb from '@/components/common/Breadcrumb';
import PageHeader from '@/components/common/PageHeader';
import AuthForm from '@/components/perPage/acoount/AuthForm';
import StoreLayout from '@/layouts/StoreLayout';

export default function Register() {
    return (
        <StoreLayout activePage="register">
            <main>
                <PageHeader
                    className="border-b border-brand/10"
                    containerClassName="mx-auto max-w-7xl px-5 pt-10 pb-12 md:px-8 md:pt-14 md:pb-16"
                    eyebrow="Join our community"
                    eyebrowClassName="mb-4 text-xs font-medium tracking-[0.2em] text-brand-muted uppercase"
                    title="Create account"
                    titleClassName="font-display text-4xl tracking-tight text-brand md:text-5xl lg:text-6xl"
                >
                    <Breadcrumb
                        page="Create account"
                        className="mb-8"
                        listClassName="flex items-center text-sm text-brand-muted"
                    />
                </PageHeader>

                <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
                    <div className="mx-auto max-w-2xl">
                        <AuthForm mode="register" />
                    </div>
                </section>
            </main>
        </StoreLayout>
    );
}
