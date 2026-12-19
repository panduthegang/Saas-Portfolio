export interface HackathonInsight {
  id: string;
  shortTitle: string;
  title: string;
  award: string;
  context: string;
  date: string;
  organizer: string;
  imageSrc: string;
  imageAlt: string;
  linkedinUrl: string;
}

export const HACKATHON_INSIGHTS: readonly HackathonInsight[] = [
  {
    id: 'gdg-code-the-cloud-2025',
    shortTitle: 'Code The Cloud',
    title: 'Code The Cloud: Winning GDG Cloud Mumbai’s 24-Hour Hackathon',
    award: '1st Place',
    context: 'Team AI Guardians',
    date: 'June 2025',
    organizer: 'GDG Cloud Mumbai × GDG on Campus',
    imageSrc: '/assets/Harsh-CCD.jpg',
    imageAlt:
      'Certificate of Appreciation awarded to Harsh Sandeep Rathod of Team AI Guardians for securing First Position at Code The Cloud CCD Edition Hackathon on 10–11 June 2025',
    linkedinUrl: 'https://lnkd.in/p/d3uDCFrU',
  },
  {
    id: 'suprathon-2k25',
    shortTitle: 'SuPrathon 2K25',
    title: 'SuPrathon 2K25: First Runner Up at a National Virtual Hackathon',
    award: '1st Runner Up',
    context: 'National Level Virtual Hackathon',
    date: 'July 2025',
    organizer: 'SuPrazo Technologies & CodeElevate Academy',
    imageSrc: '/assets/Harsh-Suprathon.png',
    imageAlt:
      'Certificate of Achievement awarded to Harsh Rathod for securing 1st Runner Up at SuPrathon 2K25 held on July 18–20, 2025',
    linkedinUrl: 'https://lnkd.in/p/dddPCZ43',
  },
] as const;
