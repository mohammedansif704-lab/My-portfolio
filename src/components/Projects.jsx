import { useState } from 'react'
import Section, { Reveal } from './Section.jsx'
import Icon from './Icon.jsx'
import { projects } from '../data/portfolio.js'

const gradients = [
  'from-indigo-500 to-purple-600',
  'from-amber-400 to-rose-500',
  'from-emerald-400 to-cyan-600',
  'from-sky-400 to-indigo-600',
  'from-fuchsia-500 to-pink-500',
  'from-teal-400 to-emerald-600',
]

export default function Projects() {
  const categories = ['All', ...new Set(projects.map((p) => p.category))]
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <Section id="projects" eyebrow="Portfolio" title="Selected work" subtitle="A few projects I’m proud of.">
      <div className="mb-10 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              active === c
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => {
          const g = gradients[projects.indexOf(p) % gradients.length]
          return (
            <Reveal key={p.title}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
                <div className="relative aspect-[16/10] overflow-hidden">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.title}
                      className="size-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`grid size-full place-items-center bg-gradient-to-br ${g} transition duration-500 group-hover:scale-105`}
                    >
                      <span className="px-6 text-center text-2xl font-bold text-white/90">{p.title}</span>
                    </div>
                  )}
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur">
                    {p.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                  <p className="mt-2 flex-1 text-slate-600 dark:text-slate-400">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-4 text-sm font-semibold">
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-indigo-600 hover:underline dark:text-indigo-400">
                        Live demo <Icon name="external" className="size-4" />
                      </a>
                    )}
                    {p.codeUrl && (
                      <a href={p.codeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-slate-600 hover:underline dark:text-slate-400">
                        Code <Icon name="github" className="size-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
