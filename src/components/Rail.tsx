import { NavLink } from 'react-router'
import { appLinks, profile, sections, socialLinks, type SectionId } from '../data/profile'
import { SocialIcon } from './SocialIcon'
import styles from './Rail.module.css'

type RailProps = {
  /** The word to stretch while its scene plays on the home page. */
  highlighted: SectionId | null
  onPreview: (section: SectionId | null) => void
}

/** Who Josiah is, where to go, and where else to find him. */
export function Rail({ highlighted, onPreview }: RailProps) {
  return (
    <div className={styles.rail}>
      <header>
        <p className={styles.name}>{profile.name}</p>
        <p className={styles.role}>{profile.role}</p>
      </header>

      <nav id="menu" aria-label="Main" tabIndex={-1} className={styles.menu}>
        <ul className={styles.index} onPointerLeave={() => onPreview(null)}>
          {sections.map(({ id, label, to }) => (
            <li key={id}>
              <NavLink
                to={to}
                viewTransition
                className={styles.entry}
                // The page's title shares this name, so the word glides into it and back.
                style={({ isActive }) => ({ viewTransitionName: isActive ? 'none' : `title-${id}` })}
                data-highlighted={id === highlighted || undefined}
                onPointerEnter={() => onPreview(id)}
                onFocus={() => onPreview(id)}
                onBlur={() => onPreview(null)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <footer className={styles.links}>
        <section className={styles.group}>
          <h2>Apps</h2>
          <ul>
            {appLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </section>
        <section className={styles.group}>
          <h2>Elsewhere</h2>
          <ul className={styles.social}>
            {socialLinks.map(({ label, icon, href }) => (
              <li key={href}>
                <a href={href} aria-label={label} title={label}>
                  <SocialIcon name={icon} />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </footer>
    </div>
  )
}
