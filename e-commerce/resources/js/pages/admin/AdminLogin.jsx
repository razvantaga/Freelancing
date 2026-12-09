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
    <section className="relative overflow-hidden bg-brand text-white p-12 flex flex-col w-full" aria-label="About Northwind Admin">
      <a href="/" className="font-display text-xl tracking-tight no-underline inline-flex items-center gap-3 text-white m-0 p-0 mb-auto">
        <span className="inline-flex h-9 w-9 items-center justify-center bg-white/10 font-display text-lg text-white" aria-hidden="true">N</span>
        <span>Northwind<span className="inline-flex items-center px-2 py-0.5 font-body text-[10px] font-semibold tracking-[0.18em] uppercase align-middle ms-2 bg-white/10 text-brand-light">Admin</span></span>
      </a>

      <div className="my-12">
        <p className="font-display text-[2.5rem] leading-tight tracking-tight mb-4">Every personalized order, in one place.</p>
        <p className="text-white/75 mb-6">Approve designs, follow production and see how your store grows, in real time.</p>
        <ul className="list-none p-0 grid gap-4 mb-0">
          {SHOWCASE_FEATURES.map((feature) => (
            <li className="flex items-center gap-4" key={feature.icon}><span className="inline-flex shrink-0 p-2 bg-white/10 text-white"><Icon name={feature.icon} size={18} /></span> {feature.label}</li>
          ))}
        </ul>
      </div>

      <p className="text-sm text-white/75 mb-0">© 2026 Northwind</p>
    </section>
  );
}

function LoginForm() {
  return (
    <section className="w-full max-w-md border border-brand/10 bg-white p-6 md:p-9 lg:p-10" aria-labelledby="adminLoginTitle">
      <a href="/" className="font-display text-xl tracking-tight no-underline inline-flex items-center gap-3 text-brand mb-8 min-[992px]:hidden">
        <span className="inline-flex h-9 w-9 items-center justify-center bg-brand font-display text-lg text-white" aria-hidden="true">N</span>
        <span>Northwind<span className="inline-flex items-center px-2 py-0.5 font-body text-[10px] font-semibold tracking-[0.18em] uppercase align-middle ms-2 bg-brand-light text-brand">Admin</span></span>
      </a>
      <p className="mb-3 hidden text-xs font-medium tracking-[0.18em] text-brand-muted uppercase min-[992px]:block">Admin</p>
      <h1 className="font-display text-4xl tracking-tight text-brand mb-2" id="adminLoginTitle">Welcome back</h1>
      <p className="text-brand-muted mb-6">Sign in to manage your store.</p>

      <form action="/admin/dashboard" method="post">
        <div className="mb-4">
          <label htmlFor="adminEmail" className="mb-1.5 block text-sm font-medium text-brand">Email</label>
          <input type="email" className="w-full border border-brand/15 bg-white px-3 py-2 text-brand placeholder:text-brand-muted/50 focus:border-brand outline-none px-4 py-3 text-base" id="adminEmail" name="email" autoComplete="username" required />
        </div>
        <div className="mb-4">
          <div className="flex justify-between">
            <label htmlFor="adminPassword" className="mb-1.5 block text-sm font-medium text-brand">Password</label>
            <a href="/forgot-password" className="text-xs text-brand-muted underline underline-offset-4 transition-colors hover:text-brand">Forgot password?</a>
          </div>
          <input type="password" className="w-full border border-brand/15 bg-white px-3 py-2 text-brand placeholder:text-brand-muted/50 focus:border-brand outline-none px-4 py-3 text-base" id="adminPassword" name="password" autoComplete="current-password" minLength={8} required />
        </div>
        <div className="flex items-center gap-2 mb-6">
          <input className="h-4 w-4 accent-brand" type="checkbox" id="adminRemember" name="remember" />
          <label className="text-sm text-brand" htmlFor="adminRemember">Keep me signed in</label>
        </div>
        <button type="submit" className="tracking-[0.12em] uppercase text-xs inline-flex items-center justify-center gap-2 border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-brand text-white hover:bg-brand/90 px-6 py-3 w-full inline-flex items-center justify-center gap-2"><Icon name="lock" size={18} /> Sign in</button>
      </form>

      <p className="text-sm text-brand-muted text-center mt-6 mb-0">Not an admin? <a href="/" className="font-medium text-brand underline underline-offset-4 transition-opacity hover:opacity-60">Go to the store</a></p>
    </section>
  );
}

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
