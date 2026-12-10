import Section, { Reveal } from './Section.jsx'
import Icon from './Icon.jsx'
import { about, profile, skills } from '../data/portfolio.js'

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="A little bit about who I am">
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="space-y-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 space-y-3 text-slate-700 dark:text-slate-300">
            <li className="flex items-center gap-3">
              <Icon name="pin" className="size-5 text-indigo-500" /> {profile.location}
            </li>
            <li className="flex items-center gap-3">
              <Icon name="mail" className="size-5 text-indigo-500" />
              <a href={`mailto:${profile.email}`} className="hover:text-indigo-600">
                {profile.email}
              </a>
            </li>
          </ul>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {about.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-slate-200 p-4 text-center dark:border-slate-800"
              >
                <p className="text-3xl font-bold text-slate-900 dark:text-white">{s.value}</p>
                <p className="mt-1 text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150} className="space-y-6">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <h3 className="mb-4 font-semibold text-slate-900 dark:text-white">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}
