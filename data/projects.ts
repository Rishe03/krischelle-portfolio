import { profile } from './profile'

export interface Project {
  name: string
  status: 'Live' | 'In progress'
  tags: string
  description: string
  linkLabel: string
  href: string
  image: string
  imageAlt: string
}

export const projects: Project[] = [
  {
    name: 'Color Identifier',
    status: 'Live',
    tags: 'Python · Real-time · Render',
    description:
      'Point your camera at an object and it names the colors it sees, in words and percentages. Built for people with color blindness.',
    linkLabel: 'Open live demo',
    href: 'https://color-identifier-cv.onrender.com/',
    image: '/images/color-identifier.png',
    imageAlt: 'Color Identifier app icon'
  },
  {
    name: 'CampusCupid',
    status: 'Live',
    tags: 'React · Vite · Supabase',
    description:
      'An anonymous campus blind-date web app for Caraga State University students.',
    linkLabel: 'Open live demo',
    href: 'https://campuscupid-9trx.onrender.com/',
    image: '/images/campuscupid.png',
    imageAlt: 'CampusCupid logo'
  },
  {
    name: 'Pocketly',
    status: 'Live',
    tags: 'Nuxt · Vue · Tailwind',
    description:
      'A savings-focused mobile banking app with pockets, spending caps, and simulated cash-in.',
    linkLabel: 'Open live demo',
    href: 'https://pocketly-frontend-18.vercel.app/',
    image: '/images/pocketly.png',
    imageAlt: 'Pocketly logo'
  }
]
