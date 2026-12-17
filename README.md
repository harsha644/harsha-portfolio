# Harsha Vardhan Konduru – Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion + Lucide React.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
```
Needs Node 18 or newer.

## Make it yours (everything is in one file)
Open **`src/data/portfolio.js`**:

| What | Where |
|---|---|
| Email (needed for the contact form) | `profile.email` |
| Phone / location (shown only if filled) | `profile.phone`, `profile.location` |
| Project GitHub and live demo links | `projects[i].githubUrl`, `projects[i].demoUrl` |
| Text, skills, education | `about`, `skills`, `education` |

Empty links show a disabled "link coming soon" button. Nothing is invented.

## Replace the placeholder files
- **Resume:** put your PDF at `public/resume.pdf` (same name). Both "Download Resume" buttons use it.
- **Profile photo:** put a square image at `public/profile.png` (about 800×800). A different file name? Change `profile.profileImage`.

## Contact form
There is no server, so the form opens the visitor's email app with a `mailto:` message addressed to `profile.email`.
If the email is empty it says so instead of pretending to send. For real sending, see the comment at the top of
`src/components/Contact.jsx` (EmailJS / Formspree).

## Deploy
Upload the `dist/` folder to Netlify, Vercel, GitHub Pages or any static host.
For GitHub Pages in a sub-folder, set `base: '/your-repo/'` in `vite.config.js`.

## Structure
```
src/
  components/  Navbar Hero About Skills Projects Education Contact Footer (+ Reveal, SectionHeading, icons)
  data/portfolio.js   all content
  hooks/              useTyping, useActiveSection
  index.css           theme colours, fonts, glass style
public/ resume.pdf, profile.png, favicon.svg
```
