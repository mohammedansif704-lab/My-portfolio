import Section, { Reveal } from './Section.jsx'
import { education, experience } from '../data/portfolio.js'

function Timeline({ heading, items }) {
  return (
    <div>
      <h3 className="mb-8 text-xl font-semibold text-slate-900 dark:text-white">{heading}</h3>
      <ol className="relative space-y-10 border-l-2 border-slate-200 pl-8 dark:border-slate-800">
        {items.map((item, i) => (
          <Reveal key={i} delay={i * 100}>
            <li className="relative">
              <span className="absolute top-1.5 -left-[2.6rem] size-4 rounded-full border-4 border-white bg-indigo-600 dark:border-slate-950" />
              <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{item.period}</p>
              <h4 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">{item.role || item.degree}</h4>
              <p className="text-slate-500">{item.company || item.school}</p>
              {item.description && <p className="mt-2 text-slate-600 dark:text-slate-400">{item.description}</p>}
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Journey"
      title="Experience & education"
      className="bg-slate-50 dark:bg-slate-900/40"
    >
      <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
        <Timeline heading="Work experience" items={experience} />
        <Timeline heading="Education" items={education} />
      </div>
    </Section>
  )
}
