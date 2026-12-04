import { SKILL_GROUPS, SKILL_HIGHLIGHTS } from '../lib/data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function Skills() {
  return (
    <section id="skilluri" className="scroll-mt-16 border-y border-white/5 bg-slate-900/30 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Competențe"
          title="Skill-uri și tehnologii"
          description="Stack-ul cu care construiesc aplicații complete, de la API și baze de date la interfețe responsive."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map(({ title, icon: Icon, description, skills }, index) => (
            <Reveal
              key={title}
              delay={index * 100}
              className="rounded-2xl border border-white/10 bg-slate-950/60 p-6 transition-colors hover:border-indigo-500/40"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
              </div>
              <p className="mt-4 text-sm text-slate-400">{description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200 transition-colors hover:border-indigo-400/40 hover:text-white"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal from="fade" className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-500">
          {SKILL_HIGHLIGHTS.map(({ label, icon: Icon }) => (
            <span key={label} className="inline-flex items-center gap-2">
              <Icon className="size-4 text-blue-400" aria-hidden="true" />
              {label}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default Skills
