import { Icon, type IconName } from './Icon'
import styles from './IconLinks.module.css'

export type IconLink = { label: string; icon: IconName; href: string }

type IconLinksProps = {
  links: IconLink[]
  /** What the links belong to, for screen readers hearing a link on its own. */
  subject?: string
}

/** A row of links shown as icons. Hovering shows each name. */
export function IconLinks({ links, subject }: IconLinksProps) {
  return (
    <ul className={styles.list}>
      {links.map(({ label, icon, href }) => (
        <li key={href}>
          <a href={href} aria-label={subject ? `${subject}: ${label}` : label} title={label}>
            <Icon name={icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}
