import { useState } from 'react'
import { Page } from '../components/Page'
import { profile } from '../data/profile'
import { pageMeta } from '../seo'
import styles from './contact.module.css'

export const meta = () =>
  pageMeta(
    'Contact Josiah Thobejane',
    'Email Josiah about work, an app or an idea.',
    '/contact/',
  )

type CopyState = 'idle' | 'copied' | 'failed'

const copyLabels: Record<CopyState, string> = {
  idle: 'Copy address',
  copied: 'Address copied',
  failed: 'Select the address above to copy it',
}

export default function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle')

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <Page title="Contact" section="contact">
      <p>Have some work in mind, a question about one of my apps, or an idea? Send me an email.</p>
      <p>
        <a className={styles.address} href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </p>
      <button type="button" className={`button ${styles.copy}`} onClick={copyAddress}>
        <span aria-live="polite">{copyLabels[copyState]}</span>
      </button>
    </Page>
  )
}
