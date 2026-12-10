import Section, { Reveal } from './Section.jsx'
import Icon from './Icon.jsx'
import { services } from '../data/portfolio.js'

export default function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="What I can do for you"
      subtitle="From idea to launch, I help you build a strong presence online."
      className="bg-slate-50 dark:bg-slate-900/40"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 100}>
            <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700">
              <div className="mb-5 grid size-12 place-items-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-950 dark:text-indigo-400">
                <Icon name={s.icon} className="size-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{s.title}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">{s.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
