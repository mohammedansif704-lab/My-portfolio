import Section, { Reveal } from './Section.jsx'
import Icon from './Icon.jsx'
import { testimonials } from '../data/portfolio.js'

export default function Testimonials() {
  return (
    <Section id="testimonials" eyebrow="Testimonials" title="What clients say">
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 100}>
            <figure className="flex h-full flex-col rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
              <Icon name="quote" className="size-8 text-indigo-200 dark:text-indigo-900" />
              <blockquote className="mt-4 flex-1 text-slate-700 dark:text-slate-300">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-sm font-bold text-white">
                  {t.name
                    .split(' ')
                    .map((w) => w[0])
                    .join('')}
                </span>
                <span>
                  <span className="block font-semibold text-slate-900 dark:text-white">{t.name}</span>
                  <span className="block text-sm text-slate-500">{t.title}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
