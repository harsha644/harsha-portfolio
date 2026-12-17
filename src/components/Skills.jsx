import { skills } from '../data/portfolio'
import { Icon } from './icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// Card widths on large screens (6-column grid), in the order the skills are listed:
// row 1 = Programming + Frontend, row 2 = Backend + Database, row 3 = Tools.
const SPAN = {
  Programming: 'lg:col-span-2',
  Frontend: 'lg:col-span-4',
  Backend: 'lg:col-span-4',
  Database: 'lg:col-span-2',
  Tools: 'lg:col-span-6',
}
const spanFor = (title) => SPAN[title] || 'lg:col-span-2'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading title="Technical skills">
          The languages, frameworks and tools I use to build and ship web applications.
        </SectionHeading>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.05} className={spanFor(group.title)}>
            <article className="glass h-full rounded-3xl p-6 transition-colors hover:border-cyan/40">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan/20 to-violet/20 text-cyan">
                  <Icon name={group.icon} size={20} />
                </span>
                <h3 className="font-display text-xl font-semibold">{group.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <li key={s} className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-fg">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
