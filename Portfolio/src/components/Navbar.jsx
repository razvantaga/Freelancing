import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../lib/data.js'
import { scrollToSection } from '../lib/utils.js'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeId, setActiveId] = useState(NAV_LINKS[0].id)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV_LINKS.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) {
        observer.observe(section)
      }
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isOpen) {
      return undefined
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const handleNavClick = (event, id) => {
    event.preventDefault()
    setIsOpen(false)
    scrollToSection(id)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        isScrolled || isOpen
          ? 'border-white/10 bg-slate-950/80 backdrop-blur-lg'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Navigare principală">
        <a
          href="#acasa"
          onClick={(event) => handleNavClick(event, 'acasa')}
          className="group flex items-center gap-2 rounded-xl font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
        >
          {PROFILE.logo ? (
            <span className="flex items-center gap-3">
              <span
                className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-slate-900 text-xl font-black tracking-tighter italic shadow-lg shadow-indigo-500/10 transition-colors group-hover:border-indigo-400/40"
                aria-hidden="true"
              >
                <span className="text-slate-100">{PROFILE.initials.charAt(0)}</span>
                <span className="bg-linear-to-br from-sky-400 via-blue-500 to-indigo-600 bg-clip-text pr-0.5 text-transparent">
                  {PROFILE.initials.charAt(1)}
                </span>
              </span>
              <span className="h-8 w-px bg-white/15" aria-hidden="true" />
              <span className="flex flex-col leading-none">
                <span className="text-sm font-bold tracking-tight text-white">
                  {PROFILE.logo.name}{' '}
                  <span className="bg-linear-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
                    {PROFILE.logo.accent}
                  </span>
                </span>
                <span className="mt-1.5 text-[0.625rem] font-medium tracking-[0.25em] text-slate-400 uppercase">
                  {PROFILE.logo.tagline}
                </span>
              </span>
            </span>
          ) : (
            <>
              <span className="flex size-9 items-center justify-center rounded-lg bg-linear-to-br from-indigo-500 to-blue-500 text-sm font-bold">
                {PROFILE.initials}
              </span>
              <span className="hidden sm:inline">{PROFILE.name}</span>
            </>
          )}
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(event) => handleNavClick(event, id)}
                aria-current={activeId === id ? 'page' : undefined}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-indigo-400 ${
                  activeId === id ? 'bg-white/5 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-white/5 hover:text-white lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Închide meniul' : 'Deschide meniul'}
        >
          {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {isOpen && (
        <ul id="mobile-menu" className="space-y-1 border-t border-white/10 px-4 py-4 lg:hidden">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(event) => handleNavClick(event, id)}
                aria-current={activeId === id ? 'page' : undefined}
                className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                  activeId === id ? 'bg-indigo-500/10 text-indigo-300' : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export default Navbar
