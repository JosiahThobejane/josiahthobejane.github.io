import electaiHome from '../assets/electai-home.webp'
import electaiNumbers from '../assets/electai-numbers.webp'
import electaiWard from '../assets/electai-ward.webp'
import reignDevices from '../assets/reign-devices.webp'
import reignHome from '../assets/reign-home.webp'
import reignUsage from '../assets/reign-usage.webp'
import what24Discussion from '../assets/what24-discussion.webp'
import what24Home from '../assets/what24-home.webp'
import what24Listings from '../assets/what24-listings.webp'
import type { IconLink } from '../components/IconLinks'
import { hackathonPostUrl } from './profile'

export type Project = {
  id: string
  name: string
  summary: string
  description: string
  /** Real, checkable numbers worth showing off. */
  highlights?: { value: number; label: string }[]
  builtWith: string
  /** CSS background behind the project's pictures. */
  background: string
  links: IconLink[]
  /** Three phone screens. The middle one is the star; the home page shows the last two. */
  screens: { src: string; alt: string }[]
}

export const projects: Project[] = [
  {
    id: 'electai',
    name: 'ElectAI',
    summary: 'What the parties promised, in their own words.',
    description:
      'A free, non-partisan guide to South Africa’s 2026 local elections. Ask about any issue and get quotes straight from the party manifestos, see who stood in your ward, and follow the official results. On the day the results came in, almost 79,000 people were on it in a single hour, and it stayed up.',
    // Google Analytics, September to December 2026. Search clicks: Google Search Console, to 16 November.
    highlights: [
      { value: 1166400, label: 'visitors' },
      { value: 633024, label: 'visitors in one day' },
      { value: 5173453, label: 'page views' },
      { value: 1899090, label: 'clicks from Google search' },
    ],
    builtWith: 'Next.js, Cloudflare Workers and Firestore',
    background: 'radial-gradient(ellipse 70% 90% at 50% 60%, #2f78f0, #001f57)',
    links: [{ label: 'Website', icon: 'website', href: 'https://www.electai.co.za' }],
    screens: [
      { src: electaiWard, alt: 'ElectAI page for finding the candidates in your ward' },
      { src: electaiHome, alt: 'ElectAI home page with a box for asking about any issue' },
      { src: electaiNumbers, alt: 'ElectAI page showing the 2026 local elections in numbers' },
    ],
  },
  {
    id: 'reign-router',
    name: 'Reign Router',
    summary: 'Run your home Wi-Fi from your phone.',
    description:
      'The Rain the101 router hides most of its settings. Reign Router puts them where you can reach them: see who is online, block a device in one tap, set bedtimes and filter websites for the whole home.',
    builtWith: 'Flutter, GetX, Firebase and Dio',
    background: 'radial-gradient(ellipse 70% 90% at 50% 60%, #1eaf9e, #06302b)',
    links: [
      { label: 'Website', icon: 'website', href: '/reignrouter/' },
      { label: 'App Store', icon: 'appStore', href: 'https://apps.apple.com/app/id6844544545' },
      {
        label: 'Google Play',
        icon: 'googlePlay',
        href: 'https://play.google.com/store/apps/details?id=com.josiahthobejane.reignrouter',
      },
    ],
    screens: [
      { src: reignDevices, alt: 'Reign Router listing the devices on a home network' },
      { src: reignHome, alt: 'Reign Router home screen showing data used this month' },
      { src: reignUsage, alt: 'Reign Router usage history by day and by device' },
    ],
  },
  {
    id: 'what24',
    name: 'what24',
    summary: 'The comment section that listings never had.',
    description:
      'Paste a link to a property or vehicle listing from sites like Property24, and start or join a discussion about that exact listing.',
    builtWith: 'Flutter, GetX, Firestore and Cloud Functions',
    background: 'radial-gradient(ellipse 70% 90% at 50% 60%, #23995a, #06301c)',
    links: [
      { label: 'Website', icon: 'website', href: 'https://what24.co.za' },
      {
        label: 'App Store',
        icon: 'appStore',
        href: 'https://apps.apple.com/za/app/what24-your-comment-section/id6788127626',
      },
      {
        label: 'Google Play',
        icon: 'googlePlay',
        href: 'https://play.google.com/store/apps/details?id=com.josiahthobejane.what24',
      },
    ],
    screens: [
      { src: what24Listings, alt: 'what24 showing car listings people are discussing' },
      { src: what24Home, alt: 'what24 home screen with a box for pasting a listing link' },
      { src: what24Discussion, alt: 'what24 discussion below a listing for a Kia Picanto' },
    ],
  },
]

export type ArchivedProject = {
  name: string
  year: number
  description: string
  builtWith: string
  link?: { label: string; href: string }
}

export const archive: ArchivedProject[] = [
  {
    name: 'Smart City app',
    year: 2021,
    description:
      'City services in one app, with tasks that let residents help their city. Won the City of Tshwane’s Smart City Hackathon.',
    builtWith: 'Flutter, Firebase, Laravel, Vue',
    link: { label: 'Post', href: hackathonPostUrl },
  },
  {
    name: 'Covid 19 App',
    year: 2020,
    description:
      'My first Flutter app. Live coronavirus case numbers for South Africa, with notifications. Discontinued.',
    builtWith: 'Flutter, Firebase, Cloud Functions',
  },
  {
    name: 'JosTweet',
    year: 2019,
    description: 'Tweet with your voice, from the command line.',
    builtWith: 'Java, Google Speech-to-Text, Twitter4j',
    link: { label: 'Code', href: 'https://github.com/JosiahThobejane/JosVoiceTweet' },
  },
  {
    name: 'JosIP',
    year: 2019,
    description: 'Shows your IP address and the country it belongs to.',
    builtWith: 'Java EE, Maven, ipify',
    link: { label: 'Code', href: 'https://github.com/JosiahThobejane/JosIP' },
  },
  {
    name: 'Josionary',
    year: 2018,
    description: 'A desktop dictionary where you add the words and their meanings yourself.',
    builtWith: 'Java, MySQL, JDBC',
    link: { label: 'Code', href: 'https://github.com/JosiahThobejane/Java-MySQL-Dictionary' },
  },
]
