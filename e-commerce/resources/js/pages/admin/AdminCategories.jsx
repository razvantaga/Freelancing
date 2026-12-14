import Icon from '@/components/UI/Icon';
import Chart from '@/components/common/admin/Chart';
import Footer from '@/components/common/admin/Footer';
import PageHeading from '@/components/common/admin/PageHeading';
import PanelHeader from '@/components/common/admin/PanelHeader';
import Sidebar from '@/components/common/admin/Sidebar';
import StatusBadge from '@/components/common/admin/StatusBadge';
import Topbar from '@/components/common/admin/Topbar';












import {
    CATEGORY_LIST,
} from '@/lib/adminData.jsx';
import { chartOptions } from '@/utils/adminHelpers';
import { useEffect, useMemo } from 'react';
import { adminColorClasses } from '../../lib/adminStyles';









function CategoriesHeader() {
    return (
        <PageHeading
            title="Categories"
            subtitle="Group products so customers find them faster"
            crumbs={[
                { label: 'Dashboard', url: '/admin/dashboard' },
                { label: 'Categories' },
            ]}
        ></PageHeading>
    );
}

function CategoryGrid() {
    const trendOptions = useMemo(
        () =>
            CATEGORY_LIST.map((category) =>
                chartOptions({
                    type: 'bar',
                    sparkline: true,
                    height: 44,
                    colors: [category.color],
                    series: [{ name: 'Orders', data: category.trend }],
                }),
            ),
        [],
    );

    return (
        <section aria-labelledby="categoryGridTitle">
            <h2 className="sr-only" id="categoryGridTitle">
                All categories
            </h2>
            <div className="grid grid-cols-12 gap-6">
                {CATEGORY_LIST.map((category, index) => (
                    <div
                        className="col-span-12 min-[768px]:col-span-6"
                        key={category.name}
                    >
                        <article className="h-full min-w-0 border border-brand/10 bg-white text-brand transition-colors hover:border-brand/30">
                            <div className="p-6">
                                <div className="mb-4 flex items-start justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <span
                                            className={
                                                'inline-flex shrink-0 p-2 ' +
                                                adminColorClasses(
                                                    category.color,
                                                )
                                            }
                                        >
                                            <Icon
                                                name={category.icon}
                                                size={20}
                                            />
                                        </span>
                                        <div>
                                            <h3 className="mb-0 text-sm font-semibold">
                                                {category.name}
                                            </h3>
                                            <p className="mb-0 text-sm text-brand-muted">
                                                {category.products} products
                                            </p>
                                        </div>
                                    </div>
                                    <StatusBadge status={category.status} />
                                </div>

                                <div className="flex items-end justify-between gap-4">
                                    <div>
                                        <p className="mb-1 text-sm text-brand-muted">
                                            Revenue this month
                                        </p>
                                        <p className="mb-0 font-display text-2xl">
                                            {category.revenue}{' '}
                                            <span className="text-sm font-semibold text-success">
                                                {category.growth}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="dash-sparkline shrink-0 overflow-hidden">
                                        <Chart
                                            id={'categoryTrend' + (index + 1)}
                                            options={trendOptions[index]}
                                            label={
                                                category.name + ' weekly trend'
                                            }
                                            className="h-full min-h-0"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2 border-t border-brand/10 bg-transparent px-4 py-3 py-4">
                                <a
                                    href="/admin/products"
                                    className="inline-flex h-10 grow items-center justify-center gap-2 border border-brand/15 bg-white px-3 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                >
                                    View products
                                </a>
                                <button
                                    type="button"
                                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center gap-2 border border-brand/15 bg-white text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                                    aria-label={'Edit ' + category.name}
                                >
                                    <Icon name="edit" size={14} />
                                </button>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </section>
    );
}

function CategoryForm() {
    return (
        <section
            className="dash-sticky min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="categoryFormTitle"
        >
            <PanelHeader
                title="Add category"
                subtitle="Create a new group for your products"
                id="categoryFormTitle"
            />

            <form
                className="p-6"
                id="categoryForm"
                action="/admin/categories"
                method="post"
            >
                <div className="mb-4">
                    <label
                        htmlFor="categoryName"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Name
                    </label>
                    <input
                        type="text"
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id="categoryName"
                        name="name"
                        placeholder="e.g. Pet accessories"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label
                        htmlFor="categoryParent"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Parent category
                    </label>
                    <div className="relative">
                        <select
                            className="w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand"
                            id="categoryParent"
                            name="parent"
                        >
                            <option value="">None (top level)</option>
                            <option value="apparel">Apparel</option>
                            <option value="home">Home</option>
                            <option value="accessories">Accessories</option>
                        </select>
                        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                            <Icon name="chevron-down" size={16} />
                        </span>
                    </div>
                </div>
                <div className="mb-4">
                    <label
                        htmlFor="categoryDescription"
                        className="mb-1.5 block text-sm font-medium text-brand"
                    >
                        Description
                    </label>
                    <textarea
                        className="w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                        id="categoryDescription"
                        name="description"
                        rows={3}
                    />
                </div>
                <div className="mb-6 flex items-center gap-2">
                    <input
                        className="h-4 w-4 accent-brand"
                        type="checkbox"
                        role="switch"
                        id="categoryVisible"
                        name="visible"
                        defaultChecked
                    />
                    <label
                        className="text-sm text-brand"
                        htmlFor="categoryVisible"
                    >
                        Show in store menu
                    </label>
                </div>
                <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 border border-brand bg-brand px-4 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                    Create category
                </button>
            </form>
        </section>
    );
}

export default function AdminCategories() {
    useEffect(() => {
        document.title = 'Categories | Northwind Admin';
    }, []);

    return (
        <>
            <a
                className="sr-only absolute top-0 left-0 z-30 m-2 inline-flex items-center bg-brand px-4 py-2 text-xs font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
                href="#dashboard-content"
            >
                Skip to content
            </a>

            <div
                className="flex min-h-screen overflow-x-clip"
                data-dashboard=""
            >
                <Sidebar activeNav="categories" />

                <div className="flex min-w-0 grow flex-col">
                    <Topbar />

                    <main
                        id="dashboard-content"
                        className="mx-auto w-full max-w-[1600px] grow px-4 py-6 text-brand min-[768px]:px-6 min-[1200px]:px-12 min-[1200px]:py-8"
                    >
                        <CategoriesHeader />

                        <div className="grid grid-cols-12 gap-6">
                            <div className="col-span-12 min-[1200px]:col-span-8">
                                <CategoryGrid />
                            </div>
                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <CategoryForm />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
