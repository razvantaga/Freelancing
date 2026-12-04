import { Quote } from 'lucide-react'
import { TESTIMONIALS } from '../lib/data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

function Testimonials() {
  return (
    <section id="testimoniale" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Testimoniale"
          title="Ce spun cei cu care am lucrat"
          description="Recomandări de la clienți și colegi despre colaborare, calitatea livrării și rezultatele obținute."
        />

        {TESTIMONIALS.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map(({ quote, name, role, company }, index) => (
              <Reveal key={`${name}-${company}`} delay={(index % 3) * 100}>
                <figure className="relative flex h-full flex-col rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition-colors hover:border-indigo-500/40">
                  <Quote className="size-8 text-indigo-500/40" aria-hidden="true" />

                  <blockquote className="mt-4 flex-1 leading-relaxed text-slate-300">
                    <p>„{quote}”</p>
                  </blockquote>

                  <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                    <span
                      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-blue-500 text-sm font-bold text-white"
                      aria-hidden="true"
                    >
                      {getInitials(name)}
                    </span>
                    <span>
                      <span className="block font-semibold text-white">{name}</span>
                      <span className="block text-sm text-slate-500">
                        {[role, company].filter(Boolean).join(', ')}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-400">Nu există testimoniale adăugate momentan.</p>
        )}
      </div>
    </section>
  )
}

export default Testimonials
