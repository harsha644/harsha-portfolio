import { about } from '../data/portfolio'
import { Icon } from './icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <SectionHeading title="About me" />
          <p className="max-w-prose text-lg leading-8 text-muted">{about.paragraph}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="glass divide-y divide-white/10 rounded-3xl">
            {about.highlights.map((h) => (
              <li key={h.title} className="flex items-center gap-4 px-5 py-4 sm:px-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan/20 to-violet/20 text-cyan">
                  <Icon name={h.icon} size={20} />
                </span>
                <span>
                  <span className="block font-medium text-fg">{h.title}</span>
                  <span className="block text-sm text-muted">{h.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
