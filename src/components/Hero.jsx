import Icon from './Icon.jsx'
import { profile } from '../data/portfolio.js'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-10 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-600/20" />
        <div className="absolute top-40 right-0 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl dark:bg-fuchsia-600/10" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
        <div>
          {profile.available && (
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Available for work
            </span>
          )}
          <p className="mb-2 text-lg font-medium text-slate-500 dark:text-slate-400">Hello, I’m</p>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
            {profile.name}
          </h1>
          <p className="mt-3 bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl dark:from-indigo-400 dark:to-fuchsia-400">
            {profile.role}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-700"
            >
              View my work
              <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href={profile.resumeUrl}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:border-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:border-white"
            >
              <Icon name="download" className="size-4" />
              Download CV
            </a>
          </div>

          <div className="mt-10 flex gap-3">
            {profile.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="grid size-11 place-items-center rounded-xl border border-slate-200 text-slate-600 transition hover:-translate-y-1 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                <Icon name={s.icon} className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-64 sm:w-80">
          <div className="absolute -inset-4 rotate-6 rounded-[2.5rem] bg-gradient-to-br from-indigo-500 to-fuchsia-500 opacity-80" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-br from-slate-100 to-slate-200 shadow-2xl dark:border-slate-900 dark:from-slate-800 dark:to-slate-900">
            {profile.photo ? (
              <img src={profile.photo} alt={profile.name} className="size-full object-cover" />
            ) : (
              <div className="grid size-full place-items-center text-7xl font-extrabold text-slate-300 dark:text-slate-700">
                {profile.initials}
              </div>
            )}
          </div>
          <div className="absolute -bottom-5 -left-6 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">6+</p>
            <p className="text-xs text-slate-500">Years experience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
