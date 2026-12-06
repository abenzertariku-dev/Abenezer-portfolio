export type SkillCategory = 'all' | 'fullstack' | 'ai-design' | 'hardware'

export interface SkillItem {
  name: string
  category: Exclude<SkillCategory, 'all'>
  level: number
  tag: string
  description: string
}

export interface ExperienceItem {
  company: string
  role: string
  period: string
  duration: string
  location: string
  description: string
  highlights: string[]
}

export interface EducationItem {
  credential: string
  title: string
  institution: string
  focus: string
}

export const PROFILE = {
  name: 'Abenezer Tariku',
  firstName: 'Abenezer',
  role: 'Full-Stack Developer & Electromechanical Specialist',
  shortRole: 'Full-Stack Web Developer · Electrician',
  location: 'Addis Ababa, Ethiopia',
  email: 'abenzertariku@gmail.com',
  photoUrl: '/Myphoto.jpg',
  cvUrl: '/abenezar_cv.pdf',
  cvDownloadName: 'Abenezer-Tariku-CV.pdf',
  tagline: 'Living at the intersection of performance, hardware precision, and digital aesthetics.',
  philosophy: [
    'For me, coding isn’t just about syntax; it’s about the "vibe" of the product — ensuring the user experience, logic, and speed all align perfectly.',
    'I focus on the big picture so your project moves from concept to launch without the traditional friction.',
    'Combining MERN full-stack engineering with real-world electromechanical and solar systems expertise.',
  ],
  socials: [
    {
      name: 'GitHub',
      handle: '@abenzertariku-dev',
      href: 'https://github.com/abenzertariku-dev',
    },
    {
      name: 'LinkedIn',
      handle: 'abenezer-tariku',
      href: 'https://www.linkedin.com/in/abenezer-tariku-42535a387',
    },
    {
      name: 'Telegram',
      handle: '@Axsum7',
      href: 'https://t.me/Axsum7',
    },
    {
      name: 'Instagram',
      handle: '@abenezer_tk7',
      href: 'https://www.instagram.com/abenezer_tk7',
    },
  ],
}

export const SKILLS: SkillItem[] = [
  {
    name: 'React & Next.js',
    category: 'fullstack',
    level: 92,
    tag: 'Frontend',
    description: 'Interactive SPAs, SSR architectures, and smooth 3D/motion UIs.',
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'fullstack',
    level: 94,
    tag: 'Language',
    description: 'Async workflows, DOM engineering, and modern full-stack logic.',
  },
  {
    name: 'HTML5 & CSS3',
    category: 'fullstack',
    level: 96,
    tag: 'Core Web',
    description: 'Semantic layouts, responsive grids, and bespoke animations.',
  },
  {
    name: 'Node.js & Express.js',
    category: 'fullstack',
    level: 88,
    tag: 'Backend',
    description: 'RESTful APIs, middleware pipelines, and enterprise app services.',
  },
  {
    name: 'MongoDB',
    category: 'fullstack',
    level: 86,
    tag: 'Database',
    description: 'MERN stack schema design, aggregation, and data modeling.',
  },
  {
    name: 'Python',
    category: 'fullstack',
    level: 82,
    tag: 'Backend / Scripting',
    description: 'Automation scripts, backend utilities, and algorithmic problem solving.',
  },
  {
    name: 'UI/UX Design (Figma)',
    category: 'ai-design',
    level: 88,
    tag: 'Design',
    description: 'High-contrast interfaces, wireframing, and product vibe alignment.',
  },
  {
    name: 'Prompt Engineering',
    category: 'ai-design',
    level: 90,
    tag: 'AI Workflows',
    description: 'Structured LLM prompting and Generative AI in practical production.',
  },
  {
    name: 'Generative AI in Practice',
    category: 'ai-design',
    level: 86,
    tag: 'AI Integration',
    description: 'Applying modern AI tooling to accelerate delivery and UX.',
  },
  {
    name: 'Auto Electromechanical Diagnosis',
    category: 'hardware',
    level: 91,
    tag: 'Diagnostics',
    description: 'Vehicle electrical troubleshooting, circuit analysis, and fault isolation.',
  },
  {
    name: 'Solar & Induction Systems',
    category: 'hardware',
    level: 89,
    tag: 'Clean Energy',
    description: 'Solar system installation and induction stove assembly engineering.',
  },
  {
    name: 'Electrical & Electronics Maintenance',
    category: 'hardware',
    level: 90,
    tag: 'Hardware',
    description: 'Component-level testing, wiring reliability, and safety standards.',
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Green Scene Energy',
    role: 'Assembly Technician',
    period: 'September 2025 – April 2026',
    duration: '8 months',
    location: 'Ethiopia',
    description:
      'Worked as an induction stove assembly technician and solar system installer, ensuring clean-energy hardware reliability from bench assembly to field installation.',
    highlights: ['Induction Stove Assembly', 'Solar System Installation', 'Quality & Safety Testing'],
  },
  {
    company: 'Debol Contractor PLC',
    role: 'Automotive Electrician',
    period: 'October 2023 – January 2025',
    duration: '1 year 4 months',
    location: 'Ethiopia',
    description:
      'Worked as an independent car electrician and diagnostic service provider, resolving complex automotive electrical and electromechanical faults.',
    highlights: ['Automotive Diagnostics', 'Independent Service Delivery', 'Electromechanical Repair'],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    credential: 'Diploma',
    title: 'Auto Electromechanical Diagnosis',
    institution: 'Misrak TVT',
    focus: 'Electromechanical systems, vehicle electronics, and diagnostic methodology.',
  },
  {
    credential: 'Certificate',
    title: 'Web and Enterprise Application Development',
    institution: 'Selam TVTC',
    focus: 'Full-stack web engineering, enterprise architecture, and database integration.',
  },
  {
    credential: 'Certificate',
    title: 'Electrical and Electronics Maintenance',
    institution: 'Selam TVTC',
    focus: 'Practical electronics troubleshooting, circuit maintenance, and safety.',
  },
]

export const CERTIFICATIONS: string[] = [
  'Generative AI in Practice',
  'Prompt Engineering',
  'JavaScript Intermediate',
  'Web and Enterprise Application Development',
]
