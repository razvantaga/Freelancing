import { useEffect, useRef, useState } from 'react'
import { CircleAlert, CircleCheck, LoaderCircle, Mail, MapPin, Phone, Send } from 'lucide-react'
import { EMAIL_PATTERN, PROFILE } from '../lib/data.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

function validateForm(values) {
  const errors = {}
  if (!values.name.trim()) {
    errors.name = 'Te rog introdu numele.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Numele trebuie să aibă cel puțin 2 caractere.'
  }
  if (!values.email.trim()) {
    errors.email = 'Te rog introdu adresa de email.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Adresa de email nu este validă.'
  }
  if (!values.message.trim()) {
    errors.message = 'Te rog scrie un mesaj.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Mesajul trebuie să aibă cel puțin 10 caractere.'
  }
  return errors
}

function FormField({ id, label, error, optional, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-300">
        {label}
        {optional && <span className="ml-1 text-slate-500">(opțional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-rose-400">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

function inputClasses(hasError) {
  return `w-full rounded-xl border bg-slate-900/60 px-4 py-3 text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/30'
      : 'border-white/10 focus:border-indigo-500 focus:ring-indigo-500/30'
  }`
}

function Contact() {
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const timeoutRef = useRef(null)

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current)
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateForm(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      const firstInvalid = Object.keys(validationErrors)[0]
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }
    // UI-only submit: simulates a network request
    setStatus('sending')
    timeoutRef.current = setTimeout(() => {
      setStatus('sent')
      setValues(EMPTY_FORM)
    }, 1200)
  }

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    disabled: status === 'sending',
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    className: inputClasses(Boolean(errors[name])),
  })

  return (
    <section id="contact" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Hai să lucrăm împreună"
          description="Ai un proiect în minte sau o oportunitate de colaborare? Trimite-mi un mesaj și îți răspund în cel mult 24 de ore."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <Reveal from="left" className="space-y-4 lg:col-span-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/50 p-5 transition-colors hover:border-indigo-500/40"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm text-slate-500">Email</span>
                <span className="block font-medium break-all text-white">{PROFILE.email}</span>
              </span>
            </a>
            {PROFILE.phone && (
              <a
                href={`tel:${PROFILE.phone.replace(/[^\d+]/g, '')}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/50 p-5 transition-colors hover:border-indigo-500/40"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-slate-500">Telefon</span>
                  <span className="block font-medium text-white">{PROFILE.phone}</span>
                </span>
              </a>
            )}
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/50 p-5">
              <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm text-slate-500">Locație</span>
                <span className="block font-medium text-white">{PROFILE.location}</span>
              </span>
            </div>
          </Reveal>

          <Reveal
            from="right"
            delay={100}
            className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 sm:p-8 lg:col-span-3"
          >
            {status === 'sent' ? (
              <div className="flex flex-col items-center py-10 text-center" role="status">
                <span className="flex size-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                  <CircleCheck className="size-7" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-semibold text-white">Mesaj trimis!</h3>
                <p className="mt-2 text-slate-400">Mulțumesc pentru mesaj. Revin cu un răspuns cât mai curând.</p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 rounded-xl border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/5"
                >
                  Trimite alt mesaj
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField id="contact-name" label="Nume" error={errors.name}>
                    <input type="text" autoComplete="name" placeholder="Numele tău" {...fieldProps('name')} />
                  </FormField>
                  <FormField id="contact-email" label="Email" error={errors.email}>
                    <input type="email" autoComplete="email" placeholder="nume@exemplu.ro" {...fieldProps('email')} />
                  </FormField>
                </div>
                <FormField id="contact-subject" label="Subiect" optional>
                  <input type="text" placeholder="Despre ce este vorba?" {...fieldProps('subject')} />
                </FormField>
                <FormField id="contact-message" label="Mesaj" error={errors.message}>
                  <textarea rows={5} placeholder="Descrie pe scurt proiectul tău..." {...fieldProps('message')} />
                </FormField>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/25 transition-colors hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {status === 'sending' ? (
                    <>
                      <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
                      Se trimite...
                    </>
                  ) : (
                    <>
                      <Send className="size-5" aria-hidden="true" />
                      Trimite mesajul
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Contact
