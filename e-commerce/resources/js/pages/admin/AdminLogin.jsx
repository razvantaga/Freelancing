import React, { useEffect } from 'react';

const SHOWCASE_FEATURES = [
  { icon: 'palette', label: 'Design approval queue' },
  { icon: 'bar-chart', label: 'Live sales analytics' },
  { icon: 'archive', label: 'Inventory and restock alerts' }
];

const ICON_PATHS = {
  'archive': (<><polyline points="21 8 21 21 3 21 3 8" /><rect x="1" y="3" width="22" height="5" /><line x1="10" y1="12" x2="14" y2="12" /></>),
  'bar-chart': (<><line x1="12" y1="20" x2="12" y2="10" /><line x1="18" y1="20" x2="18" y2="4" /><line x1="6" y1="20" x2="6" y2="16" /></>),
  'lock': (<><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>),
  'palette': (<><circle cx="13.5" cy="6.5" r="1.5" /><circle cx="17.5" cy="10.5" r="1.5" /><circle cx="8.5" cy="7.5" r="1.5" /><circle cx="6.5" cy="12.5" r="1.5" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.75 1.5-1.66 0-.43-.17-.83-.44-1.12-.28-.29-.44-.68-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z" /></>)
};

function Icon({ name, size = 20, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICON_PATHS[name] || null}
    </svg>
  );
}

function LoginShowcase() {
  return (
    <section className="dash-auth-showcase relative overflow-hidden text-white rounded-xl my-4 p-12 flex flex-col w-full" aria-label="About Northwind Admin">
      <a href="/" className="text-lg font-semibold no-underline inline-flex items-center gap-2 text-white m-0 p-0 mb-auto">
        <span className="dashboard-brand-mark inline-flex items-center justify-center rounded-lg" aria-hidden="true">N</span>
        <span>Northwind<span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 rounded-full bg-warning bg-white/10 text-warning uppercase align-middle ms-2">Admin</span></span>
      </a>

      <div className="my-12">
        <p className="text-[2.5rem] leading-tight mb-4">Every personalized order, in one place.</p>
        <p className="text-white/75 mb-6">Approve designs, follow production and see how your store grows, in real time.</p>
        <ul className="list-none p-0 grid gap-4 mb-0">
          {SHOWCASE_FEATURES.map((feature) => (
            <li className="flex items-center gap-4" key={feature.icon}><span className="inline-flex shrink-0 rounded-lg p-2 bg-white/25 text-white"><Icon name={feature.icon} size={18} /></span> {feature.label}</li>
          ))}
        </ul>
      </div>

      <p className="text-sm text-white/75 mb-0">© 2026 Northwind</p>
    </section>
  );
}

function LoginForm() {
  return (
    <section className="col-span-11 col-span-12 min-[576px]:col-span-8 col-span-12 min-[768px]:col-span-6 col-span-12 min-[992px]:col-span-9 col-span-12 min-[1200px]:col-span-7 col-span-12 min-[1400px]:col-span-6" aria-labelledby="adminLoginTitle">
      <h1 className="text-2xl font-semibold mb-2" id="adminLoginTitle">Welcome back</h1>
      <p className="text-slate-500 mb-6">Sign in to manage your store.</p>

      <form action="/admin/dashboard" method="post">
        <div className="mb-4">
          <label htmlFor="adminEmail" className="mb-1.5 block text-sm font-medium text-slate-700">Email</label>
          <input type="email" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 px-4 py-3 text-base" id="adminEmail" name="email" autoComplete="username" required />
        </div>
        <div className="mb-4">
          <div className="flex justify-between">
            <label htmlFor="adminPassword" className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
            <a href="/forgot-password" className="text-sm">Forgot password?</a>
          </div>
          <input type="password" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 px-4 py-3 text-base" id="adminPassword" name="password" autoComplete="current-password" minLength={8} required />
        </div>
        <div className="flex items-center gap-2 mb-6">
          <input className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary/30" type="checkbox" id="adminRemember" name="remember" />
          <label className="text-sm text-slate-700" htmlFor="adminRemember">Keep me signed in</label>
        </div>
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/30 px-6 py-3 text-base w-full inline-flex items-center justify-center gap-2"><Icon name="lock" size={18} /> Sign in</button>
      </form>

      <p className="text-sm text-slate-500 text-center mt-6 mb-0">Not an admin? <a href="/">Go to the store</a></p>
    </section>
  );
}

export default function AdminLogin() {
  useEffect(() => {
    document.title = 'Sign in | Northwind Admin';
  }, []);

  return (
    <main id="dashboard-content" className="min-h-screen">
      <div className="w-full px-3">
        <div className="grid grid-cols-12 min-h-screen">
          <div className="col-span-12 min-[992px]:col-span-6 hidden min-[992px]:flex">
            <LoginShowcase />
          </div>
          <div className="col-span-12 min-[992px]:col-span-6 flex items-center justify-center py-12">
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}
