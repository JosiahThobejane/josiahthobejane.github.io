import { useRef, type MouseEvent } from 'react'
import { Link, useOutletContext } from 'react-router'
import mtnSession from '../assets/mtn-session.webp'
import { CountUp } from '../components/CountUp'
import { ProjectCard } from '../components/ProjectCard'
import { Stage } from '../components/Stage'
import { mtnPostUrl, profile } from '../data/profile'
import { projects } from '../data/projects'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSectionInView } from '../hooks/useSectionInView'
import { pageMeta } from '../seo'
import styles from './home.module.css'
import type { ShellContext } from './shell'

/** The biggest one leads here; the Projects page keeps its own order. */
const featured = [...projects].sort((a, b) => Number(!!b.highlights) - Number(!!a.highlights))

export const meta = () =>
  pageMeta(
    'Josiah Thobejane, mobile developer',
    'Mobile developer in Pretoria, South Africa. Maker of the Flutter apps Reign Router and what24.',
    '/',
  )

export default function Home() {
  const { scene, playing, onTogglePlaying, onRead } = useOutletContext<ShellContext>()
  const { greeting } = scene
  const reducedMotion = useReducedMotion()
  const homeRef = useRef<HTMLDivElement>(null)
  const aboutRef = useRef<HTMLElement>(null)
  useSectionInView(homeRef, onRead)

  function scrollToAbout(event: MouseEvent) {
    event.preventDefault()
    aboutRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    aboutRef.current?.focus({ preventScroll: true })
  }

  return (
    <div ref={homeRef}>
      <div className={styles.hero}>
        <Stage scene={scene} drifting={playing} />
        <div className={styles.greeting}>
          <h1>
            <span className="visually-hidden">Hi, </span>
            <span
              key={greeting.text}
              lang={greeting.lang}
              className={styles.hello}
              aria-hidden="true"
            >
              {greeting.text},
            </span>
            I’m Josiah
          </h1>
          <p>I build mobile apps for things South Africans deal with every day.</p>
          <Link className={styles.stat} to="/projects#electai" viewTransition>
            <strong>
              <CountUp value={1166400} />
            </strong>{' '}
            visitors came to ElectAI, my guide to the 2026 local elections.
          </Link>
          <div className={styles.actions}>
            <a className="button" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a
              className={styles.down}
              href="#about"
              onClick={scrollToAbout}
              aria-label="Read more"
              title="Read more"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 9l7 7 7-7" />
              </svg>
            </a>
            {onTogglePlaying && (
              <button
                type="button"
                className={styles.toggle}
                onClick={onTogglePlaying}
                aria-label={playing ? 'Pause animation' : 'Play animation'}
                title={playing ? 'Pause animation' : 'Play animation'}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={playing ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5v14l11-7z'} />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      <section
        ref={aboutRef}
        id="about"
        data-section="about"
        className={`${styles.section} ${styles.about}`}
        tabIndex={-1}
        aria-labelledby="about-title"
      >
        <div>
          <h2 id="about-title">I’ve been building software since 2018.</h2>
          <p>
            It started with a desktop dictionary in Java. In 2020 I built my first Flutter app, which
            tracked Covid 19 cases, then took Flutter to hackathons and won one. All of that was
            before I used it at work.
          </p>
          <Link className={styles.more} to="/about" viewTransition>
            More about me
          </Link>
        </div>
        <ul className={styles.numbers}>
          <li>
            <strong>{projects.length}</strong> apps you can use today
          </li>
          <li>
            <strong>1st</strong> at Tshwane’s Smart City Hackathon
          </li>
        </ul>
        <div className={styles.mtn}>
          <img
            src={mtnSession}
            alt="Josiah presenting from a laptop on the yellow MTN App Academy stage, beside a slide that asks: What is an API?"
            width={1142}
            height={520}
            loading="lazy"
          />
          <h3>I taught APIs for MTN.</h3>
          <p>
            In 2023 I presented an episode of MTN Business’s App Academy, using Flutter and Postman.
          </p>
          <a className={styles.more} href={mtnPostUrl}>
            See the post on LinkedIn
          </a>
        </div>
      </section>

      <section
        data-section="projects"
        className={`${styles.section} ${styles.projects}`}
        aria-labelledby="projects-title"
      >
        <div className={styles.cards}>
          <div>
            <h2 id="projects-title">Apps for everyday problems.</h2>
            <Link className={styles.more} to="/projects" viewTransition>
              See all projects
            </Link>
          </div>
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          <p className={styles.older}>
            My older projects are in the{' '}
            <Link to="/archive" viewTransition>
              archive
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        data-section="contact"
        className={`${styles.section} ${styles.contact}`}
        aria-labelledby="contact-title"
      >
        <h2 id="contact-title">Have some work in mind?</h2>
        <p>Or a question about one of my apps, or just an idea. Send me an email.</p>
        <a className={styles.address} href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </section>
    </div>
  )
}
