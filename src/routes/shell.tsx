import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { Mark } from '../components/Mark'
import { Rail } from '../components/Rail'
import type { SectionId } from '../data/profile'
import type { Scene } from '../data/scenes'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useTour } from '../hooks/useTour'
import styles from './shell.module.css'

export type ShellContext = {
  scene: Scene
  playing: boolean
  /** Missing when the visitor's device asks for reduced motion. */
  onTogglePlaying?: () => void
  /** Called with the home page section being read, or null at the top. */
  onRead: (section: SectionId | null) => void
}

/** Scrolls only if the menu is out of view, unlike following the link would. */
function goToMenu(event: MouseEvent) {
  event.preventDefault()
  document.getElementById('menu')?.focus()
}

export default function Shell() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const mainRef = useRef<HTMLElement>(null)
  const shownPath = useRef(pathname)
  const reducedMotion = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [reading, setReading] = useState<SectionId | null>(null)
  const playing = isHome && !reading && !paused && !reducedMotion
  const { scene, preview } = useTour(playing)

  // Starts screen readers and the Tab key at the new page's content, as a full page load would.
  useEffect(() => {
    if (shownPath.current === pathname) return
    shownPath.current = pathname
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  const context: ShellContext = {
    scene,
    playing,
    onRead: setReading,
    onTogglePlaying: reducedMotion ? undefined : () => setPaused(!paused),
  }

  return (
    <div className={styles.shell} data-home={isHome || undefined}>
      <div className={styles.view}>
        <nav aria-label="Shortcuts">
          <Link to="/" viewTransition className={styles.home} aria-label="Josiah Thobejane, home">
            <Mark />
          </Link>
          <a href="#menu" className={styles.toMenu} onClick={goToMenu}>
            Menu
          </a>
        </nav>
        <main ref={mainRef} tabIndex={-1} className={styles.main}>
          <Outlet context={context} />
        </main>
      </div>
      <div className={styles.rail}>
        <Rail highlighted={isHome ? (reading ?? scene.section) : null} onPreview={preview} />
      </div>
    </div>
  )
}
