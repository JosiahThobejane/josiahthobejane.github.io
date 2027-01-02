import type { SocialIconName } from '../components/SocialIcon'

export const profile = {
  name: 'Josiah Thobejane',
  role: 'Mobile developer in Pretoria, South Africa',
  email: 'me@josiahthobejane.com',
  url: 'https://josiahthobejane.com',
}

export const socialLinks: { label: string; icon: SocialIconName; href: string }[] = [
  { label: 'GitHub', icon: 'github', href: 'https://github.com/josiahthobejane' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com/in/josiahthobejane' },
  { label: 'X (Twitter)', icon: 'x', href: 'https://twitter.com/josiahthobejane' },
  {
    label: 'YouTube',
    icon: 'youtube',
    href: 'https://www.youtube.com/channel/UC85eZrwrl1A1e9a2UiObPyw',
  },
]

/** Josiah's post about the session. The awards site no longer hosts the video. */
export const mtnPostUrl =
  'https://www.linkedin.com/feed/update/urn:li:activity:7120428645524860930/'

/** Josiah's post about winning the City of Tshwane's Smart City Hackathon. */
export const hackathonPostUrl =
  'https://www.linkedin.com/feed/update/urn:li:activity:6791064544098713600/'

export const appLinks = [
  { label: 'ElectAI', href: 'https://www.electai.co.za' },
  { label: 'Reign Router', href: '/reignrouter/' },
  { label: 'what24', href: 'https://what24.co.za' },
]

/** The menu. Hovering one on the home page plays its scenes. */
export const sections = [
  { id: 'about', label: 'About', to: '/about' },
  { id: 'projects', label: 'Projects', to: '/projects' },
  { id: 'archive', label: 'Archive', to: '/archive' },
  { id: 'contact', label: 'Contact', to: '/contact' },
] as const

export type SectionId = (typeof sections)[number]['id']
