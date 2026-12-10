import Icon from './Icon.jsx'
import { profile } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="flex gap-2">
          {profile.socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.name}
              className="grid size-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800"
            >
              <Icon name={s.icon} className="size-4" />
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-2 grid size-9 place-items-center rounded-lg bg-slate-900 text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-900"
          >
            <Icon name="up" className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
