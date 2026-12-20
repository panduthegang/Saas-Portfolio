import verifaiImg from '../assets/images/verifai_showcase_1797750668426.jpg';
import codingHustlersImg from '../assets/images/coding_hustlers_showcase_1797750668907.jpg';
import promptVaultImg from '../assets/images/prompt_vault_showcase_1797750671178.jpg';

export interface CaseStudyProject {
  id: string;
  name: string;
  title: string;
  meta: string;
  summary: string;
  liveUrl: string;
  image: string;
  imageAlt: string;
  surfaceBg: string;
  skeletonBg: string;
  accentHoverText: string;
}

export const CASE_STUDY_PROJECTS: readonly CaseStudyProject[] = [
  {
    id: 'verifai',
    name: 'Verifai',
    title: 'Verifai: Multilingual AI News Verification & Timeline Analysis',
    meta: '2025 · Full-Stack & AI · 1st & 2nd Hackathon',
    summary:
      'Built for both winning hackathon runs — 1st Place at GDG Cloud Mumbai (Code The Cloud) and 1st Runner Up at SuPrathon 2K25. Verifies claims in Hindi, Marathi, and Gujarati with 85%+ accuracy and voice input.',
    liveUrl: 'https://verifai-by-house-stark.vercel.app/',
    image: verifaiImg,
    imageAlt:
      'Aluminum tablet on a cobalt pedestal displaying the Verifai news verification interface with a timeline chart and verified article cards',
    surfaceBg: '#004BB8',
    skeletonBg: '#003A91',
    accentHoverText: 'group-hover:text-[#edf4fc]',
  },
  {
    id: 'prompt-vault',
    name: 'Prompt Vault',
    title: 'Prompt Vault: Organized Workspace for Prompts, Skills & Links',
    meta: '2026 · Product & Full-Stack',
    summary:
      'Personal knowledge organizer for prompts, skill.md files, and links with Supabase Realtime community snapshots, folders, image storage, admin tools, and OTP password reset.',
    liveUrl: 'https://www.prompt-vault.in/',
    image: promptVaultImg,
    imageAlt:
      'Layered dark archival index cards inside a forest emerald tray with lime-yellow Prompts, emerald Links, and Knowledge divider tabs',
    surfaceBg: '#0B3D24',
    skeletonBg: '#072A19',
    accentHoverText: 'group-hover:text-[#F1F78C]',
  },
  {
    id: 'coding-hustlers',
    name: 'Coding Hustlers',
    title: 'Coding Hustlers: AI-Powered Interview & Skill Assessment',
    meta: '2025 · AI Platform & UI/UX',
    summary:
      'Personalized technical interview practice featuring adaptive questions, real-time code evaluation, automated feedback, progress analytics, and role-based access control.',
    liveUrl: 'https://coding-hustlers.vercel.app/',
    image: codingHustlersImg,
    imageAlt:
      'Dark laptop on a burnt-orange desk showing code evaluation syntax, a circular skill proficiency score ring, and a compact mechanical macropad',
    surfaceBg: '#D9441A',
    skeletonBg: '#B83612',
    accentHoverText: 'group-hover:text-[#fff3ee]',
  },
] as const;
