export interface StatRow {
  id: string;
  value: string;
  label: string;
  surfaceClass: string;
  valueColorClass: string;
  labelColorClass: string;
}

export const STATISTICS: readonly StatRow[] = [
  {
    id: 'client-projects',
    value: '05',
    label: 'Client Projects Delivered',
    surfaceClass: 'bg-[#dce4ef]',
    valueColorClass: 'text-cobalt',
    labelColorClass: 'text-[#003a91]',
  },
  {
    id: 'experience',
    value: '1+',
    label: 'Year of Experience',
    surfaceClass: 'bg-[#a9c0de]',
    valueColorClass: 'text-[#003485]',
    labelColorClass: 'text-[#002f78]',
  },
  {
    id: 'hackathon-podiums',
    value: '2×',
    label: 'National Hackathon Podiums',
    surfaceClass: 'bg-[#7699cb]',
    valueColorClass: 'text-[#002763]',
    labelColorClass: 'text-[#002359]',
  },
  {
    id: 'gdg-winner',
    value: '1st',
    label: 'GDG Cloud Mumbai Hackathon',
    surfaceClass: 'bg-[#4172b8]',
    valueColorClass: 'text-white',
    labelColorClass: 'text-white',
  },
  {
    id: 'suprathon-runner-up',
    value: '2nd',
    label: 'SuPrathon 2K25 · 1st Runner Up',
    surfaceClass: 'bg-[#004bb8]',
    valueColorClass: 'text-white',
    labelColorClass: 'text-white',
  },
] as const;
