import { useState } from 'react'
import { CATEGORIES, PROJECTS } from '../lib/data.js'
import ProjectCard from './ProjectCard.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function Projects() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0])

  const visibleProjects =
    activeCategory === CATEGORIES[0]
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  return (
    <section id="proiecte" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Portofoliu"
          title="Proiecte selectate"
          description="O parte din aplicațiile la care am lucrat, de la sisteme backend în Laravel la interfețe în React și Next.js."
        />

        <Reveal className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filtrează proiectele">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
                activeCategory === category
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                  : 'border border-white/10 text-slate-400 hover:border-white/20 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </Reveal>

        {visibleProjects.length > 0 ? (
          // Keyed by category so the cards re-animate after each filter change
          <div key={activeCategory} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, index) => (
              <Reveal key={project.title} from="scale" delay={(index % 3) * 100}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-400">Nu există proiecte în această categorie momentan.</p>
        )}
      </div>
    </section>
  )
}

export default Projects
