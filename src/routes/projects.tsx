import { Page } from '../components/Page'
import { ProjectEntry } from '../components/ProjectEntry'
import { projects } from '../data/projects'
import { pageMeta } from '../seo'

export const meta = () =>
  pageMeta(
    'Projects by Josiah Thobejane',
    'Reign Router runs your Rain the101 from your phone. what24 adds a comment section to property and vehicle listings. ElectAI explains South Africa’s 2026 local elections.',
    '/projects/',
  )

export default function Projects() {
  return (
    <Page title="Projects" section="projects" wide>
      {projects.map((project) => (
        <ProjectEntry key={project.id} project={project} />
      ))}
    </Page>
  )
}
