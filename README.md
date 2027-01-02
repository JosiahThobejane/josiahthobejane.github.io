# josiahthobejane.com

My personal site. React, TypeScript, Vite and React Router, prerendered to static HTML.

```sh
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run typecheck
npm run build      # static site in dist/client
npm run preview    # serve the build
```

## Where things are

- `src/data`: the words and links. Edit `projects.ts` to add a project.
- `src/routes`: one file per page. `shell.tsx` holds the menu that every page shares.
- `src/components`: the home page stage, the menu and shared page parts.
- `public`: files served as they are, including the Reign Router site, its privacy policy and the FirstCheck redirect.

Pushing to `master` builds the site and publishes it to the `gh-pages` branch.
