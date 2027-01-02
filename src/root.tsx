import '@fontsource-variable/anybody/wdth.css'
import '@fontsource-variable/mulish'
import './global.css'
import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { profile } from './data/profile'

// Only the live domain reports to Google Analytics, so local work stays out of the numbers.
const analytics = `
if (location.hostname === 'josiahthobejane.com') {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-Z2RBEKMZG5';
  document.head.append(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', 'G-Z2RBEKMZG5');
}`

const person = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'Mobile Developer',
  url: `${profile.url}/`,
  image: `${profile.url}/og.jpg`,
  knowsAbout: ['Flutter', 'Dart', 'Firebase', 'Mobile Development'],
  sameAs: ['https://github.com/JosiahThobejane', 'https://linkedin.com/in/josiahthobejane'],
})

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-ZA">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: analytics }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: person }} />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

/** Shown for the moment it takes an unknown URL to load on the client. */
export function HydrateFallback() {
  return null
}
