import { FiCheck, FiEye } from "react-icons/fi";

export default function LeftSide({ benefits, title, subtitle }) {
  return (
    <section className="relative m-4 hidden flex-col justify-between overflow-hidden rounded-2xl bg-slate-900 p-12 text-white lg:flex">
      <div className="absolute inset-0 opacity-[0.06]">
        <div className="h-full w-full bg-[repeating-linear-gradient(135deg,white_0,white_2px,transparent_2px,transparent_26px)]" />
      </div>

      {/* Logo */}
      <div className="relative z-10 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-highlight text-xl font-bold text-slate-900">
          C
        </div>

        <span className="text-2xl font-bold">Contractly</span>
      </div>

      <div className="relative z-10 max-w-md">
        <h1 className="text-5xl font-bold leading-[1.1]">{title}</h1>

        <p className="mt-6 text-base leading-7 text-white/70">{subtitle}</p>

        <ul className="mt-10 space-y-4">
          {benefits.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 text-base font-medium text-white"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-highlight text-slate-900">
                <FiCheck size={14} />
              </span>

              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 border-t border-white/20 pt-5 text-sm text-white/70">
        <strong className="block text-white font-bold">
          Contract management became much easier.
        </strong>
        Legal Operations Team
      </div>
    </section>
  );
}
