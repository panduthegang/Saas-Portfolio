export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'web-design',
    index: '00-1',
    title: 'Web Design',
    description:
      'Crafting responsive websites where clear hierarchy meets purposeful interaction.',
    imageSrc: '/assets/service-web-design.jpg',
    imageAlt:
      'Minimalist silver laptop on a cobalt blue surface with soft botanical leaf shadows',
  },
  {
    id: 'app-design',
    index: '00-2',
    title: 'App Design',
    description:
      'Designing intuitive mobile and product interfaces built for speed and everyday flow.',
    imageSrc: '/assets/service-app-design.jpg',
    imageAlt:
      'Matte cobalt blue smartphone angled against a seamless royal blue backdrop',
  },
  {
    id: 'brand-identity',
    index: '00-3',
    title: 'Brand Identity Design',
    description:
      'Designing identities where story meets timeless aesthetics.',
    imageSrc: '/assets/service-brand-identity.jpg',
    imageAlt:
      'Brand identity kit with fanned cobalt and ivory color swatches, embossed cotton business cards, envelope, and drafting pen on a blue desk',
  },
  {
    id: 'development',
    index: '00-4',
    title: 'Development',
    description:
      'Engineering clean full-stack software, APIs, and reliable backend systems.',
    imageSrc: '/assets/service-development.jpg',
    imageAlt:
      'Mechanical keyboard connected to a laptop on a cobalt blue developer desk in natural daylight',
  },
] as const;
