import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { profile } from '../data/portfolio'
import useTyping from '../hooks/useTyping'
import { GithubIcon, LinkedinIcon } from './icons'

const resumeHref = `${import.meta.env.BASE_URL}${profile.resumeFile}`
const imageSrc = `${import.meta.env.BASE_URL}${profile.profileImage}`

export default function Hero() {
  const reduce = useReducedMotion()
  const typed = useTyping(profile.roles)

  // One orchestrated entrance on page load; nothing else moves on its own.
  const container = { hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.09 } } }
  const item = reduce
    ? { hidden: {}, show: {} }
    : { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } }

  return (
    <section id="home" className="relative isolate overflow-hidden pt-28 sm:pt-32">
      <div className="grid-fade absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:pb-28">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.h1
            variants={item}
            className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m {profile.name}.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 min-h-[2rem] font-display text-xl font-medium text-cyan sm:text-2xl"
            aria-label={profile.roles.join(' | ')}
          >
            <span aria-hidden="true">
              {typed}
              <span className="caret" />
            </span>
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            &ldquo;{profile.intro}&rdquo;
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-6 py-3 font-semibold text-ink shadow-[0_10px_30px_-10px_rgb(56_214_245/0.6)] transition hover:brightness-110 active:scale-[0.98]"
            >
              View My Projects
              <ArrowDown size={18} className="transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href={resumeHref}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-fg transition hover:border-cyan/60 hover:bg-white/10 active:scale-[0.98]"
            >
              <Download size={18} aria-hidden="true" /> Download Resume
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-fg transition hover:border-cyan/60 hover:text-cyan"
            >
              <GithubIcon />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-fg transition hover:border-cyan/60 hover:text-cyan"
            >
              <LinkedinIcon />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div
            className="absolute -inset-3 translate-x-2 sm:translate-x-4 sm:translate-y-4 translate-y-2 rounded-[2rem] border border-violet/40 bg-gradient-to-br from-violet/15 to-cyan/10"
            aria-hidden="true"
          />
          <div className="glass relative overflow-hidden rounded-[2rem] p-3">
            <img
              src={imageSrc}
              alt={`Portrait of ${profile.name}`}
              width="640"
              height="640"
              className="aspect-square w-full rounded-[1.4rem] object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
