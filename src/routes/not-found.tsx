import { Link } from 'react-router'
import { Page } from '../components/Page'

export const meta = () => [
  { title: 'Page not found, Josiah Thobejane' },
  { name: 'robots', content: 'noindex' },
]

export default function NotFound() {
  return (
    <Page title="This page doesn’t exist.">
      <p>
        The link may be old. My current work is on the <Link to="/projects">projects page</Link>.
      </p>
    </Page>
  )
}
