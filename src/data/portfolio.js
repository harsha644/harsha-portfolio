// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to personalise the site. Everything shown on
//  the page comes from here. Empty strings ('') are placeholders.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Harsha Vardhan Konduru',
  shortName: 'Harsha',
  roles: ['Python Developer', 'Full Stack Developer', 'AI Enthusiast'],
  intro:
    'I build practical web applications and intelligent solutions using Python, Django, React, and MySQL.',
  github: 'https://github.com/harsha644',
  linkedin: 'https://www.linkedin.com/in/harsha-vardhan-konduru-a16a18298/',

  // TODO: put your real email here (for example 'you@example.com').
  // While this is empty, the contact form explains what is missing
  // instead of pretending to send a message.
  email: 'harshavardhankonduru532@gmail.com',
  // TODO: optional phone number. Leave '' to hide it.
  phone: '9390825805',
  location: 'Vijayawada, Andhra Pradesh', // e.g. 'Vijayawada, Andhra Pradesh'

  resumeFile: 'harsha_resume_py.pdf', // file lives in /public/resume.pdf
  profileImage: 'linkedin_profile_square.jpg', // file lives in /public/profile.png
}

export const about = {
  paragraph:
    'I am a Computer Science graduate passionate about Python development, backend engineering, and building practical software applications. I enjoy solving problems, developing REST APIs, working with databases, and creating user-friendly web applications. I am continuously improving my technical skills and looking for opportunities to contribute to real-world projects.',
  highlights: [
    { icon: 'GraduationCap', title: 'Computer Science graduate', text: 'B.Tech, class of 2026' },
    { icon: 'Code2', title: 'Python and Django development', text: 'Backend-first web applications' },
    { icon: 'Network', title: 'REST API development', text: 'Django REST Framework, JWT auth' },
    { icon: 'Database', title: 'MySQL database management', text: 'Schemas, queries and relationships' },
    { icon: 'Lightbulb', title: 'Problem-solving and continuous learning', text: 'Always building something new' },
  ],
}

export const skills = [
  { title: 'Programming', icon: 'Terminal', items: ['Python', 'JavaScript', 'SQL'] },
  { title: 'Frontend', icon: 'LayoutTemplate', items: ['HTML', 'CSS', 'React.js', 'Tailwind CSS'] },
  {
    title: 'Backend',
    icon: 'Server',
    items: ['Django', 'Django REST Framework', 'Flask', 'REST APIs', 'JWT Authentication'],
  },
  { title: 'Database', icon: 'Database', items: ['MySQL'] },
  { title: 'Tools', icon: 'Wrench', items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
]

// githubUrl / demoUrl: paste your real links between the quotes.
// Empty strings show a disabled "link coming soon" button.
export const projects = [
  {
    title: 'PriceLens AI',
    subtitle: 'Smart Product Review & Price Analyzer',
    description:
      'A smart product analysis application designed to help users compare products and understand customer reviews across Amazon India and Flipkart.',
    features: [
      'Product comparison',
      'Review sentiment analysis',
      'Price analysis',
      'Product matching',
      'JWT authentication',
      'REST API integration',
    ],
    tech: ['Python', 'Django REST Framework', 'React.js', 'MySQL', 'VADER', 'TextBlob'],
    githubUrl: 'https://github.com/harsha644/PriceLens-AI',
    demoUrl: '',
  },
  {
    title: 'E-Commerce Application',
    subtitle: 'Full-stack online shopping experience',
    description:
      'A full-stack e-commerce application designed to provide a simple online shopping experience.',
    features: [
      'Product catalog',
      'Shopping cart',
      'User authentication',
      'Checkout functionality',
      'Order tracking',
      'Stock validation',
    ],
    tech: ['Python', 'Django', 'React.js', 'MySQL', 'REST APIs'],
    githubUrl: 'https://github.com/harsha644/django-ecommerse-project',
    demoUrl: '',
  },
]

export const education = [
  {
    degree: 'B.Tech, Computer Science and Engineering',
    school: 'SRK Institute of Technology, Vijayawada',
    year: '2026',
    cgpa: '6.85',
  },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
