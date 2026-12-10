import { useState } from 'react'
import Section, { Reveal } from './Section.jsx'
import Icon from './Icon.jsx'
import { profile } from '../data/portfolio.js'

const input =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-white'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // No backend yet: opens the visitor's email app with the message filled in.
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Project inquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const cards = [
    { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: 'phone', label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: 'pin', label: 'Location', value: profile.location },
  ]

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s work together"
      subtitle="Have a project in mind? Send me a message and I’ll get back to you within 24 hours."
      className="bg-slate-50 dark:bg-slate-900/40"
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="space-y-4">
          {cards.map((c) => {
            const Tag = c.href ? 'a' : 'div'
            return (
              <Tag
                key={c.label}
                href={c.href}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                  <Icon name={c.icon} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-slate-500">{c.label}</span>
                  <span className="block truncate font-semibold text-slate-900 dark:text-white">{c.value}</span>
                </span>
              </Tag>
            )
          })}
        </Reveal>

        <Reveal delay={150}>
          <form
            onSubmit={submit}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Name</span>
                <input name="name" required value={form.name} onChange={update} placeholder="Your name" className={input} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Email</span>
                <input name="email" type="email" required value={form.email} onChange={update} placeholder="you@email.com" className={input} />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Message</span>
              <textarea name="message" required rows="5" value={form.message} onChange={update} placeholder="Tell me about your project…" className={input} />
            </label>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-700 sm:w-auto"
            >
              Send message <Icon name="arrow" className="size-4" />
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
