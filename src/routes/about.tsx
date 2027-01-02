import { Link } from 'react-router'
import { Page } from '../components/Page'
import { hackathonPostUrl, mtnPostUrl } from '../data/profile'
import { pageMeta } from '../seo'

export const meta = () =>
  pageMeta(
    'About Josiah Thobejane',
    'I build mobile apps in Flutter, mostly for things South Africans deal with every day.',
    '/about/',
  )

export default function About() {
  return (
    <Page title="From a Java dictionary to the App Store." section="about">
      <p>
        In 2017 I was publishing to the Amazon App Store from the lab PCs at Rosebank College. Java
        came next, with a desktop dictionary in 2018 and then a program that tweets whatever you say
        to it. Both are in the <Link to="/archive">archive</Link>.
      </p>
      <p>
        I picked up Flutter in 2020 to build a Covid 19 app with live case numbers for South Africa.
        Then I took it to hackathons, and in 2021 Tumelo Baloyi and I{' '}
        <a href={hackathonPostUrl}>won the City of Tshwane’s Smart City Hackathon</a>. Only after
        that did Flutter become my day job.
      </p>
      <p>
        In 2023 I <a href={mtnPostUrl}>presented a session on APIs</a> for MTN Business’s App
        Academy.
      </p>
      <p>
        These days I build apps for things South Africans deal with every day. Reign Router opens up
        a home router that hides its best settings. what24 gives property and car listings a comment
        section. ElectAI helped more than a million visitors make sense of the 2026 local elections.
        You can see all three under <Link to="/projects">projects</Link>.
      </p>
      <p>I have a soft spot for fintech and bots, and I still find Flutter amazing.</p>
    </Page>
  )
}
