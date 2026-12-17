import { useState } from 'react'
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

/*
  HOW THE CONTACT FORM WORKS
  --------------------------
  There is no server behind this site, so the form does not send mail by itself.
  When you press "Send Message" it opens the visitor's email app with the message
  already written (a mailto: link) addressed to profile.email.

  If profile.email is still empty, the form tells the visitor that email is not
  set up yet instead of pretending to send.

  WANT REAL SENDING? Replace the body of handleSubmit with a call to a service
  such as EmailJS or Formspree, e.g.
      await fetch('https://formspree.io/f/YOUR_FORM_ID', { method: 'POST', body: new FormData(e.target) })
  and set status to 'sent' when it succeeds.
*/

const inputClass =
  'w-full rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-fg placeholder:text-muted/70 transition focus:border-cyan focus:bg-white/8 focus:outline-none focus:ring-2 focus:ring-cyan/40'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | missing | opened

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!profile.email) {
      setStatus('missing')
      return
    }
    const f = new FormData(e.target)
    const body = `${f.get('message')}\n\n-- ${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(body)}`
    setStatus('opened')
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading title="Contact">
          Looking for a Python or full-stack developer? Send a message and I will get back to you.
        </SectionHeading>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr]">
        <Reveal>
          <div className="glass h-full rounded-3xl p-6 sm:p-8">
            <ul className="space-y-5">
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan/15 text-cyan">
                  <Mail size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted">Email</span>
                  {profile.email ? (
                    <a href={`mailto:${profile.email}`} className="font-medium hover:text-cyan">
                      {profile.email}
                    </a>
                  ) : (
                    <span className="font-medium text-muted">[your-email@example.com]</span>
                  )}
                </span>
              </li>
              {(profile.phone || true) && (
                <li className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan/15 text-cyan">
                    <Phone size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">Phone</span>
                    <span className={`font-medium ${profile.phone ? '' : 'text-muted'}`}>
                      {profile.phone || '[your phone number]'}
                    </span>
                  </span>
                </li>
              )}
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan/15 text-cyan">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted">Location</span>
                  <span className={`font-medium ${profile.location ? '' : 'text-muted'}`}>
                    {profile.location || '[your city, state]'}
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-8 flex gap-3 border-t border-white/10 pt-6">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-3 font-medium transition hover:border-cyan/60 hover:text-cyan"
              >
                <GithubIcon size={18} /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-3 font-medium transition hover:border-cyan/60 hover:text-cyan"
              >
                <LinkedinIcon size={18} /> LinkedIn
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 sm:p-8" noValidate={false}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Name</span>
                <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={inputClass} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputClass} />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-medium">Subject</span>
              <input name="subject" type="text" required placeholder="What is this about?" className={inputClass} />
            </label>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-medium">Message</span>
              <textarea name="message" required rows={5} placeholder="Write your message here" className={`${inputClass} resize-y`} />
            </label>

            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-7 py-3 font-semibold text-ink transition hover:brightness-110 active:scale-[0.98]"
            >
              <Send size={18} aria-hidden="true" /> Send Message
            </button>

            <div aria-live="polite" className="mt-5">
              {status === 'missing' && (
                <p className="flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  The site owner has not added an email address yet, so this message was not sent. Please use the GitHub or
                  LinkedIn links instead.
                </p>
              )}
              {status === 'opened' && (
                <p className="flex items-start gap-2 rounded-xl border border-cyan/30 bg-cyan/10 p-4 text-sm text-fg">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-cyan" aria-hidden="true" />
                  Your email app should open with the message ready. Press send there to deliver it.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
