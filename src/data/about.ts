export const ABOUT_VALUES = [
  'Ownership & clean execution',
  'Systems & product thinking',
  'Clarity under tight deadlines',
] as const;

export const ABOUT_STATEMENT =
  'I build at the intersection of UI/UX design, backend systems, and full-stack software. Using React, TypeScript, Java Spring Boot, and modern cloud tools, I turn complex ideas into products that ship cleanly and scale. Driven by clarity, systems thinking, and attention to detail, I craft software that doesn’t just look right—it works under pressure.';

export interface SkillGroup {
  category: string;
  items: readonly string[];
}

export const TECHNICAL_SKILLS: readonly SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    category: 'Frameworks & Libraries',
    items: [
      'Spring Boot',
      'React.js',
      'Next.js',
      'Node.js',
      'Tailwind CSS',
      'Framer Motion',
    ],
  },
  {
    category: 'Tools & Platforms',
    items: [
      'Firebase',
      'Supabase',
      'Git',
      'GitHub',
      'Clerk',
      'Liveblocks',
      'REST APIs',
      'Figma',
      'Canva',
      'Adobe XD',
    ],
  },
  {
    category: 'Concepts',
    items: [
      'Full-Stack Development',
      'Exploratory Data Analysis',
      'Data Visualization',
      'Cloud Computing',
      'UI/UX Design',
    ],
  },
] as const;

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: readonly string[];
}

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    role: 'Software Developer',
    company: 'Esamyak Software Pvt. Ltd.',
    location: 'Dahisar (East), Mumbai, India',
    period: 'Dec 2025 – Present',
    highlights: [
      'Develop full-stack features for a client-facing lot and inventory management application using React (Vite) and Java 21 with Spring Boot.',
      'Built a reports module for downloading purchase and sale lot reports as PDF and Excel, with server-side PDF generation from HTML templates.',
      'Contributed to bulk Excel upload with row previews and duplicate detection, plus dashboard views summarizing purchases, sales, and lot activity.',
    ],
  },
] as const;

export interface ProjectHighlight {
  name: string;
  subtitle: string;
  stack: string;
  summary: string;
  liveUrl: string;
}

export const KEY_PROJECTS: readonly ProjectHighlight[] = [
  {
    name: 'Verifai',
    subtitle: 'Real-Time Fake News Detection System',
    stack: 'React.js · TypeScript · Firebase · Gemini API · Serper · i18n',
    summary:
      'Dual hackathon winner (1st at Code The Cloud & 1st Runner Up at SuPrathon 2K25). Multilingual verification supporting Hindi, Marathi, and Gujarati with 85%+ accuracy, timeline visualization, and voice input.',
    liveUrl: 'https://verifai-by-house-stark.vercel.app/',
  },
  {
    name: 'Prompt Vault',
    subtitle: 'Prompt, Skill & Link Organizer',
    stack: 'React.js · TypeScript · Supabase · React Router · Framer Motion',
    summary:
      'Personal dashboard with folders, soft-delete, and image storage, paired with a community snapshot library, live Realtime notifications, admin tools, and OTP password reset.',
    liveUrl: 'https://www.prompt-vault.in/',
  },
  {
    name: 'Coding Hustlers',
    subtitle: 'AI-Powered Interview & Skill Assessment',
    stack: 'React.js · TypeScript · Firebase Auth · Tailwind CSS · Gemini API',
    summary:
      'Interview practice platform featuring personalized questions, automated feedback, real-time code evaluation with progress analytics, and role-based access control.',
    liveUrl: 'https://coding-hustlers.vercel.app/',
  },
] as const;

export const EDUCATION = {
  institution: 'Thakur College of Engineering and Technology',
  location: 'Mumbai, India',
  degree: 'Bachelor of Technology in Artificial Intelligence and Data Science',
  period: 'Nov 2022 – Jun 2026',
  cgpa: '8.95 / 10',
  coursework: [
    'Computer Architecture',
    'Machine Learning Algorithms',
    'Computational Theory',
  ],
} as const;

export const CERTIFICATIONS = [
  { title: 'Google AI Essentials', issuer: 'Coursera' },
  { title: 'Foundations of Cybersecurity', issuer: 'Google' },
  { title: 'Network Security', issuer: 'Google' },
  { title: 'Security Risk Management', issuer: 'Google' },
  { title: 'Foundations of UX Design', issuer: 'Google' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco' },
] as const;
