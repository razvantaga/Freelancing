import Footer from '@/components/common/admin/Footer';
import Sidebar from '@/components/common/admin/Sidebar';
import Topbar from '@/components/common/admin/Topbar';

import CategoriesHeader from '@/components/perPage/admin/products/CategoriesHeader';
import CategoryForm from '@/components/perPage/admin/products/CategoryForm';
import CategoryGrid from '@/components/perPage/admin/products/CategoryGrid';

import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function AdminCategories({ categories }) {
    const [editingCategory, setEditingCategory] = useState(null);
    const [deletingCategory, setDeletingCategory] = useState(null);

    useEffect(() => {
        document.title = 'Categories | Northwind Admin';
    }, []);

    const handleEdit = (category) => {
        setEditingCategory(category);
    };

    const handleDelete = (category) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${category.name}"?`,
        );

        if (!confirmed) {
            return;
        }

        router.delete(`/admin/categories/${category.id}`, {
            preserveScroll: true,
        });
    };

    const handleCancelEdit = () => {
        setEditingCategory(null);
    };

    const handleCancelDelete = () => {
        setDeletingCategory(null);
    };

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
                                <CategoryGrid
                                    categories={categories}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />
                            </div>

                            <div className="col-span-12 min-[1200px]:col-span-4">
                                <CategoryForm
                                    category={editingCategory}
                                    onCancel={handleCancelEdit}
                                />
                            </div>
                        </div>
                    </main>

                    <Footer />
                </div>
            </div>
        </>
    );
}
