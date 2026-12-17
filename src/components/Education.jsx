import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading title="Education" />
      </Reveal>
      <div className="flex flex-col gap-5">
        {education.map((e) => (
          <Reveal key={e.degree}>
            <article className="glass flex flex-col gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-5">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan/25 to-violet/25 text-cyan">
                  <GraduationCap size={28} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold sm:text-2xl">{e.degree}</h3>
                  <p className="mt-1 text-muted">{e.school}</p>
                </div>
              </div>
              <dl className="flex gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-center">
                  <dt className="text-xs text-muted">Graduation</dt>
                  <dd className="font-display text-xl font-semibold">{e.year}</dd>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-center">
                  <dt className="text-xs text-muted">CGPA</dt>
                  <dd className="font-display text-xl font-semibold">{e.cgpa}</dd>
                </div>
              </dl>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
