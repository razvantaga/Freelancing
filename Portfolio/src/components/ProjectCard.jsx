import { ExternalLink } from 'lucide-react'
import { GithubIcon } from './BrandIcons.jsx'

function ProjectCard({ project }) {
  const Icon = project.icon

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-950/50">
      <div className={`relative flex aspect-video items-center justify-center overflow-hidden bg-linear-to-br ${project.gradient}`}>
        {project.image ? (
          <>
            <img
              src={project.image}
              alt={`Captură de ecran: ${project.title}`}
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-transparent to-transparent" aria-hidden="true" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_60%)]" aria-hidden="true" />
            <Icon className="size-14 text-white/80 transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
          </>
        )}
        <span className="absolute top-3 left-3 rounded-full bg-slate-950/60 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-white">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tehnologii">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-md bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-300">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-4 text-sm">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
          >
            <GithubIcon className="size-4" />
            GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-indigo-300"
          >
            <ExternalLink className="size-4" />
            Live Demo
          </a>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
