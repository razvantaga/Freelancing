import Icon from '@/components/UI/Icon';
import { SHOWCASE_FEATURES } from '@/lib/adminData.jsx';

export default function LoginShowcase() {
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
