import { Page } from '../components/Page'
import { archive } from '../data/projects'
import { pageMeta } from '../seo'
import styles from './archive.module.css'

export const meta = () =>
  pageMeta(
    'Archive of early projects by Josiah Thobejane',
    'Older and discontinued projects, from a Java dictionary in 2018 to a winning hackathon app in 2021.',
    '/archive/',
  )

export default function Archive() {
  return (
    <Page title="Archive" section="archive" wide>
      <p className={styles.intro}>
        Things I made while figuring out what I liked about software. None of them are maintained.
      </p>
      <ul className={styles.list}>
        {archive.map(({ name, year, description, builtWith, link }) => (
          <li key={name} className={styles.item}>
            <span className={styles.year}>{year}</span>
            <div>
              <h2>{name}</h2>
              <p>{description}</p>
              <p className={styles.builtWith}>{builtWith}</p>
            </div>
            {link && (
              <a href={link.href} aria-label={`${name}: ${link.label.toLowerCase()}`}>
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </Page>
  )
}
