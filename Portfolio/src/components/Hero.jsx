import { ArrowRight, Code, Download, Mail, Server } from 'lucide-react'
import { HERO_STATS, PROFILE } from '../lib/data.js'
import { scrollToSection } from '../lib/utils.js'
import Reveal from './Reveal.jsx'

function Hero() {
  return (
    <section id="acasa" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute right-0 bottom-0 size-80 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Disponibil pentru proiecte noi
            </span>
          </Reveal>

          <Reveal
            as="h1"
            delay={100}
            className="mt-6 text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl xl:text-6xl"
          >
            Construiesc aplicații web{' '}
            <span className="bg-linear-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
              rapide și scalabile
            </span>
            , de la baza de date până la interfață.
          </Reveal>

          <Reveal as="p" delay={200} className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            Sunt {PROFILE.name}, {PROFILE.role}. Am 2 ani de experiență în dezvoltarea de backend cu Laravel, PHP și
            MySQL și 2 ani în frontend cu JavaScript, React și Next.js. Transform idei în produse curate, testate și
            ușor de întreținut.
          </Reveal>

          <Reveal delay={300} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#proiecte"
              onClick={(event) => {
                event.preventDefault()
                scrollToSection('proiecte')
              }}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              Vezi Proiectele
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault()
                scrollToSection('contact')
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-semibold text-white transition-colors hover:border-indigo-400/50 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              <Mail className="size-5" />
              Contact
            </a>
            {PROFILE.cv?.url && (
              <a
                href={PROFILE.cv.url}
                download={PROFILE.cv.fileName}
                className="group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-indigo-300 transition-colors hover:bg-indigo-500/10 hover:text-indigo-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                <Download className="size-5 transition-transform group-hover:translate-y-0.5" />
                Descarcă CV
              </a>
            )}
          </Reveal>

          <Reveal as="dl" delay={400} className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {HERO_STATS.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-sm text-slate-500">{label}</dt>
                <dd className="mt-1 text-2xl font-bold text-white">{value}</dd>
              </div>
            ))}
          </Reveal>
        </div>

        {PROFILE.photo && (
          <Reveal
            from="right"
            delay={200}
            className="relative order-first mx-auto w-full max-w-[16rem] sm:max-w-xs lg:order-none lg:max-w-sm"
          >
            <div
              className="absolute -inset-6 rounded-[3rem] bg-linear-to-br from-indigo-600/30 via-blue-600/15 to-transparent blur-2xl"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-indigo-400/30"
              aria-hidden="true"
            />

            <div className="relative rounded-[2rem] bg-linear-to-br from-indigo-400 via-blue-500/50 to-white/10 p-0.5 shadow-2xl shadow-indigo-950/60">
              <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-slate-900">
                <img
                  src={PROFILE.photo}
                  alt={`${PROFILE.name}, ${PROFILE.role}`}
                  width="740"
                  height="919"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-slate-950/70 to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="absolute -top-3 -right-3 flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 shadow-lg backdrop-blur animate-float sm:-right-6">
              <Code className="size-4 text-indigo-400" aria-hidden="true" />
              React · Next.js
            </div>
            <div className="absolute -bottom-3 -left-3 flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 shadow-lg backdrop-blur animate-float-delayed sm:-left-6">
              <Server className="size-4 text-blue-400" aria-hidden="true" />
              Laravel · PHP · MySQL
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export default Hero
