// ============================================================
//  ALL WEBSITE CONTENT LIVES HERE.
//  This is placeholder (fake) data — replace it with your real info.
// ============================================================

export const profile = {
  name: 'Alex Morgan',
  initials: 'AM',
  role: 'Creative Developer & Designer',
  tagline: 'I design and build fast, beautiful digital experiences.',
  intro:
    'Hi! I craft websites, brands and interfaces that people love to use. I mix clean code with thoughtful design to help businesses stand out online.',
  location: 'Dubai, UAE',
  email: 'hello@example.com',
  phone: '+971 50 000 0000',
  available: true, // shows the "Available for work" badge
  photo: '', // put an image path like '/me.jpg' (inside /public) — leave empty to show initials
  resumeUrl: '#', // link to your CV/PDF
  socials: [
    { name: 'GitHub', url: 'https://github.com/', icon: 'github' },
    { name: 'LinkedIn', url: 'https://linkedin.com/', icon: 'linkedin' },
    { name: 'Instagram', url: 'https://instagram.com/', icon: 'instagram' },
    { name: 'Behance', url: 'https://behance.net/', icon: 'behance' },
  ],
}

export const about = {
  paragraphs: [
    'I’m a multidisciplinary creative with 6+ years of experience working with startups, agencies and global brands. My work sits at the intersection of design, motion and development.',
    'When I’m not designing or coding, you’ll find me shooting photos, editing videos, or exploring new coffee spots around the city.',
  ],
  stats: [
    { value: '6+', label: 'Years experience' },
    { value: '80+', label: 'Projects completed' },
    { value: '40+', label: 'Happy clients' },
    { value: '12', label: 'Awards' },
  ],
}

export const services = [
  { title: 'Web Development', description: 'Fast, responsive websites and web apps built with modern tools like React.', icon: 'code' },
  { title: 'UI / UX Design', description: 'Clean, user-focused interfaces designed in Figma, from wireframe to polished UI.', icon: 'layout' },
  { title: 'Branding', description: 'Logos, colour systems and brand guidelines that tell your story clearly.', icon: 'pen' },
  { title: 'Video Editing', description: 'Engaging edits for social media, ads and YouTube with motion graphics.', icon: 'video' },
]

export const skills = [
  { category: 'Development', items: ['React', 'JavaScript', 'Tailwind CSS', 'Node.js', 'HTML & CSS', 'Git'] },
  { category: 'Design', items: ['Figma', 'Photoshop', 'Illustrator', 'UI Design', 'Prototyping'] },
  { category: 'Media', items: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Photography'] },
]

// category is used for the filter buttons on the Projects section
export const projects = [
  {
    title: 'Nova Finance Dashboard',
    category: 'Web',
    description: 'A real-time analytics dashboard for a fintech startup with charts and dark mode.',
    tags: ['React', 'Tailwind', 'Charts'],
    image: '', // e.g. '/projects/nova.jpg' — empty shows a gradient
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Bloom Café Branding',
    category: 'Branding',
    description: 'Full brand identity for a specialty coffee shop: logo, packaging and menu.',
    tags: ['Logo', 'Packaging', 'Print'],
    image: '',
    liveUrl: '#',
    codeUrl: '',
  },
  {
    title: 'Pulse Fitness App',
    category: 'UI/UX',
    description: 'Mobile app design for workout tracking with a playful, motivating interface.',
    tags: ['Figma', 'Mobile', 'Prototype'],
    image: '',
    liveUrl: '#',
    codeUrl: '',
  },
  {
    title: 'Horizon Travel Website',
    category: 'Web',
    description: 'A booking website for a travel agency with search, filters and smooth animations.',
    tags: ['React', 'Vite', 'API'],
    image: '',
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Urban Beats Promo',
    category: 'Video',
    description: 'A 60-second promo video for a music festival, edited with motion graphics.',
    tags: ['Premiere', 'After Effects'],
    image: '',
    liveUrl: '#',
    codeUrl: '',
  },
  {
    title: 'Aura Skincare E-commerce',
    category: 'UI/UX',
    description: 'Online store redesign that improved conversions with a simpler checkout flow.',
    tags: ['UX Research', 'E-commerce'],
    image: '',
    liveUrl: '#',
    codeUrl: '',
  },
]

export const experience = [
  {
    role: 'Senior Frontend Developer',
    company: 'Pixel Studio',
    period: '2023 — Present',
    description: 'Leading the frontend team, building React apps and design systems for international clients.',
  },
  {
    role: 'UI/UX Designer',
    company: 'Brightwave Agency',
    period: '2021 — 2023',
    description: 'Designed websites and mobile apps for 20+ brands, from research to final handoff.',
  },
  {
    role: 'Junior Web Developer',
    company: 'Startup Hub',
    period: '2019 — 2021',
    description: 'Built landing pages and marketing sites, and learned the craft of shipping fast.',
  },
]

export const education = [
  {
    degree: 'B.Sc. Computer Science',
    school: 'City University',
    period: '2015 — 2019',
  },
  {
    degree: 'Google UX Design Certificate',
    school: 'Coursera',
    period: '2020',
  },
]

export const testimonials = [
  {
    quote: 'Alex delivered our website ahead of schedule and the design blew us away. Highly recommended!',
    name: 'Sarah Johnson',
    title: 'CEO, Nova Finance',
  },
  {
    quote: 'Professional, creative and easy to work with. Our brand finally feels like us.',
    name: 'Omar Haddad',
    title: 'Founder, Bloom Café',
  },
  {
    quote: 'The promo video got us thousands of views in the first week. Amazing work.',
    name: 'Lena Fischer',
    title: 'Marketing Lead, Urban Beats',
  },
]
