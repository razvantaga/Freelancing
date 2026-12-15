import { useEffect } from 'react';
import LoginShowcase from '@/components/perPage/admin/auth/LoginShowcase';
import LoginForm from '@/components/perPage/admin/auth/LoginForm';

export default function AdminLogin() {
  useEffect(() => {
    document.title = 'Sign in | Northwind Admin';
  }, []);

  return (
    <main id="dashboard-content" className="min-h-screen">
      <div className="w-full">
        <div className="grid grid-cols-12 min-h-screen">
          <div className="col-span-12 min-[992px]:col-span-6 hidden min-[992px]:flex">
            <LoginShowcase />
          </div>
          <div className="col-span-12 min-[992px]:col-span-6 flex items-center justify-center px-4 py-12">
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}
