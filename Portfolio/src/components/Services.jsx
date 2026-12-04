import { CircleAlert, Check } from 'lucide-react'
import { SERVICES } from '../lib/data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function Services() {
  return (
    <section id="servicii" className="scroll-mt-16 border-y border-white/5 bg-slate-900/30 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Servicii" title="Probleme pe care le rezolv"
          description="Transform problemele concrete ale afacerii tale în aplicații web care funcționează, de la idee până la lansare și mentenanță."
        />

        {SERVICES.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ title, icon: Icon, problem, description, features }, index) => (
              <Reveal key={title} delay={(index % 3) * 100}>
                <article
                  className="flex h-full flex-col rounded-2xl border border-white/10 bg-slate-950/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500/20 to-blue-500/10 text-indigo-400">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>

                  <p className="mt-3 flex items-start gap-2 rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">
                    <CircleAlert className="mt-0.5 size-4 shrink-0 text-amber-400" aria-hidden="true" />
                    <span>
                      <span className="sr-only">Problema: </span>
                      {problem}
                    </span>
                  </p>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-400">{description}</p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                    {features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                        <Check className="size-4 shrink-0 text-indigo-400" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-400">Nu există servicii adăugate momentan.</p>
        )}
      </div>
    </section>
  )
}

export default Services
