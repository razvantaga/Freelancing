import { PROFILE, SOCIAL_LINKS } from '../lib/data.js'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <p className="text-sm text-slate-500">
          © {CURRENT_YEAR} {PROFILE.name}. Toate drepturile rezervate.
        </p>
        <ul className="flex items-center gap-3">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={label}
                className="flex size-10 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition-colors hover:border-indigo-500/40 hover:text-indigo-300"
              >
                <Icon className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default Footer
