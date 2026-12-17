import { profile } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './icons'

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-10 text-center sm:flex-row sm:px-8 sm:text-left">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="text-sm text-muted">Python Developer | Full Stack Developer</p>
        </div>
        <div className="flex items-center gap-3">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 transition hover:border-cyan/60 hover:text-cyan">
            <GithubIcon size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 transition hover:border-cyan/60 hover:text-cyan">
            <LinkedinIcon size={18} />
          </a>
        </div>
        <p className="text-sm text-muted">&copy; {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  )
}
