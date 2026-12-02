# Ahmed Magdy | Copiloteer

[![Website](https://img.shields.io/badge/Website-amgdy.com-80381a?style=flat-square)](https://amgdy.com/)

My professional website and the home of **Copiloteer**. I'm the MEA Lead Solution Engineer, AI & Apps at Microsoft. I work with teams across the Middle East and Africa to bring AI apps and agents into production.

[![Ahmed Magdy, Copiloteer](public/social-preview-copiloteer.png)](https://amgdy.com/)

## Site Highlights

- The hero bio completes itself like a Copilot ghost-text suggestion.
- **What I do** shows focus-area chips next to a "prompt to production" terminal that plays an example agent run.
- **Region** has a dot map of the Middle East and Africa with arcs from Riyadh, plus counters for years in tech, companies, roles, and public repos.
- **Ask Copiloteer** (<kbd>⌘K</kbd> / <kbd>Ctrl K</kbd>) is a command palette with quick answers, section jumps, and links.
- The name letters hop on hover, the waving hand fires confetti, and a rocket tracks reading progress. Decorative animations settle instead of looping while you read.
- As you scroll, a plane flies down the career timeline, leaving a contrail that fills the line, then lands on the nearest role and turns into that role's icon. Project illustrations draw into view. Browsers without scroll timelines use spring entrance animations, and reduced-motion mode shows everything at rest.
- Microsoft brand typography by default: italic Segoe Serif for the name and section titles, Segoe Sans for subheads and body text with Text and Small optical sizes, Segoe Serif numerals, Cascadia Code for code. The Segoe fonts are licensed and not bundled, so the site names locally installed fonts only. Each stack tries Segoe or Cascadia first, then the editorial picks (Aptos, Georgia, SF Mono), then Windows defaults (Segoe UI Variable, Segoe UI, Cambria, Consolas), then macOS defaults (San Francisco, Helvetica Neue, New York, Menlo). Windows 11 includes Cascadia Code and Cascadia Mono.
- An editorial alternative with a serif display face and mono labels. Switch with the **Aa** button in the nav (wider than 420px) or **Switch typography** in Ask Copiloteer. The choice is saved, and the switch plays a circular reveal unless reduced motion is on.
- iPhone safe-area spacing, 44px touch targets, system light/dark appearance, and a glassy navigation bar.
- An "a." monogram icon in the site's navy and mint, drawn from Newsreader Italic outlines (OFL), so it doesn't depend on installed fonts. Browser tabs get a plain version; the Home Screen, app and Android maskable icons add the orbit rings and satellite dot from the share card.
- Career timeline with role icons, employer logos, country flags, and earlier roles back to 2004 available on demand
- Selected GitHub projects with star counts and last-push dates
- Search and social metadata using Schema.org, Open Graph, and X cards
- Automated testing, production builds, and GitHub Pages deployment

## Technology

- React 19 and TypeScript 7
- Vite 8
- React Icons and country-flag-icons
- Vitest 5 and Testing Library
- oxlint
- GitHub Actions and GitHub Pages

## Local Development

Use Node.js 26 and npm:

```bash
npm ci
npm start
```

The development server runs at [http://localhost:5173](http://localhost:5173) by default.

The lockfile pins dependency versions and integrity hashes without pinning a registry. Local installs can use a mirror; GitHub Pages CI uses the public npm registry.

## Validation

Run the same checks used by the deployment workflow:

```bash
npm run lint
npm test
npm run build
```

## Build-time Data

- `npm run stats` refreshes [github-stats.json](src/data/github-stats.json) from the GitHub API. It reads the repository list from the project cards. If the API call fails, it keeps the last snapshot, so builds never fail because of it. Set `GITHUB_TOKEN` to avoid rate limits.
- The Region dot map is pre-generated from Natural Earth data and committed. To regenerate it, run:

  ```bash
  npm i --no-save topojson-client world-atlas && node scripts/generate-mea-map.mjs
  ```

## Deployment

Pushes to `main` trigger the [GitHub Actions deployment workflow](.github/workflows/deploy.yml). The workflow installs dependencies, refreshes the GitHub stats, runs the linter and test suite, creates an optimized production build, and deploys it to GitHub Pages. It also runs every Monday at 04:17 UTC so the stats stay current.

Production site: [https://amgdy.com](https://amgdy.com/)

_Originally inspired by [michaeldfaber/michaeldfaber.github.io](https://github.com/michaeldfaber/michaeldfaber.github.io)._
