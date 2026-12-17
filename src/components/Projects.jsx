import { Check, ExternalLink } from 'lucide-react'
import { projects } from '../data/portfolio'
import { GithubIcon } from './icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function LinkButton({ href, children, icon, primary }) {
  const base =
    'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition active:scale-[0.98]'
  if (!href) {
    return (
      <span
        className={`${base} cursor-not-allowed border border-dashed border-white/20 text-muted`}
        title="Add this link in src/data/portfolio.js"
      >
        {icon} {children} (link coming soon)
      </span>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${
        primary
          ? 'bg-gradient-to-r from-cyan to-violet text-ink hover:brightness-110'
          : 'border border-white/15 bg-white/5 text-fg hover:border-cyan/60 hover:bg-white/10'
      }`}
    >
      {icon} {children}
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading title="Projects">
          Two full-stack applications built with a Python backend, a React frontend and a MySQL database.
        </SectionHeading>
      </Reveal>

      <div className="flex flex-col gap-8">
        {projects.map((p, i) => (
          <Reveal key={p.title}>
            <article className="glass relative overflow-hidden rounded-3xl p-6 sm:p-9">
              <div
                className={`absolute inset-x-0 top-0 h-1 ${
                  i % 2 === 0 ? 'bg-gradient-to-r from-cyan to-violet' : 'bg-gradient-to-r from-violet to-cyan'
                }`}
                aria-hidden="true"
              />
              <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <h3 className="font-display text-2xl font-semibold sm:text-3xl">{p.title}</h3>
                  <p className="mt-1 font-medium text-cyan">{p.subtitle}</p>
                  <p className="mt-4 max-w-prose leading-7 text-muted">{p.description}</p>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${p.title} technologies`}>
                    {p.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-violet/30 bg-violet/10 px-2.5 py-1 text-xs font-medium text-fg"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <LinkButton href={p.githubUrl} icon={<GithubIcon size={16} />} primary>
                      GitHub
                    </LinkButton>
                    <LinkButton href={p.demoUrl} icon={<ExternalLink size={16} aria-hidden="true" />}>
                      Live demo
                    </LinkButton>
                  </div>
                </div>

                <div>
                  <h4 className="mb-4 font-display text-lg font-semibold">Features</h4>
                  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-fg">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-cyan/15 text-cyan">
                          <Check size={13} strokeWidth={3} aria-hidden="true" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
