import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { EXPERIENCE } from '../lib/data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function Experience() {
  return (
    <section id="experienta" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experiență"
          title="Parcursul meu profesional"
          description="Firmele în care am lucrat și proiectele la care am contribuit, de la backend în Laravel la frontend în React și Next.js."
        />

        {EXPERIENCE.length > 0 ? (
          <ol className="relative space-y-10 border-l border-white/10 pl-8 sm:pl-10">
            {EXPERIENCE.map((job) => (
              <Reveal as="li" key={`${job.company}-${job.period}`} from="left" className="relative">
                <span
                  className={`absolute top-1 -left-[2.6rem] flex size-5 items-center justify-center rounded-full border-4 border-slate-950 sm:-left-[3.1rem] ${
                    job.current ? 'bg-indigo-500' : 'bg-slate-600'
                  }`}
                  aria-hidden="true"
                />

                <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition-colors hover:border-indigo-500/40">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{job.role}</h3>
                      <p className="mt-1 flex items-center gap-2 font-medium text-indigo-300">
                        <Briefcase className="size-4 shrink-0" aria-hidden="true" />
                        {job.company}
                      </p>
                    </div>
                    {job.current && (
                      <span className="w-fit rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                        Poziție actuală
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-4" aria-hidden="true" />
                      {job.period}
                    </span>
                    {job.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-4" aria-hidden="true" />
                        {job.location}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 leading-relaxed text-slate-400">{job.description}</p>

                  {job.tags?.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tehnologii folosite">
                      {job.tags.map((tag) => (
                        <li key={tag} className="rounded-md bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-300">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        ) : (
          <p className="text-center text-slate-400">Nu există experiență adăugată momentan.</p>
        )}
      </div>
    </section>
  )
}

export default Experience
