import Reveal from './Reveal.jsx'

function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold tracking-widest text-indigo-400 uppercase">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-slate-400">{description}</p>}
    </Reveal>
  )
}

export default SectionHeading
