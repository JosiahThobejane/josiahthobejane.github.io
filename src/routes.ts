import { index, layout, route, type RouteConfig } from '@react-router/dev/routes'

export default [
  layout('routes/shell.tsx', [
    index('routes/home.tsx'),
    route('about', 'routes/about.tsx'),
    route('projects', 'routes/projects.tsx'),
    route('archive', 'routes/archive.tsx'),
    route('contact', 'routes/contact.tsx'),
    route('*', 'routes/not-found.tsx'),
  ]),
] satisfies RouteConfig
