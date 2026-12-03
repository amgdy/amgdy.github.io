# Ahmed Magdy | Copiloteer

[![Website](https://img.shields.io/badge/Website-amgdy.com-80381a?style=flat-square)](https://amgdy.com/)

My professional website and the home of **Copiloteer**. I'm the MEA Lead Solution Engineer, AI & Apps at Microsoft. I work with teams across the Middle East and Africa to bring AI apps and agents into production.

[![Ahmed Magdy, Copiloteer](public/social-preview-copiloteer.jpg)](https://amgdy.com/)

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
- Pre-rendered HTML, so search engines, link previews and AI crawlers read the full page without running JavaScript. The browser then hydrates it and the animations take over.
- Search, social and AI-agent metadata generated from the same data the page uses: Schema.org JSON-LD (Person, ProfilePage and one SoftwareSourceCode entry per project), Open Graph and X cards with a 1200×630 JPEG under 300 KB, `rel="me"` profile links, a sitemap, and an [llms.txt](https://llmstxt.org/) summary
- WebMCP tools for in-browser AI agents (see below)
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

- `npm run stats` refreshes [github-stats.json](src/data/github-stats.json) from the GitHub API. It reads the repository list from [projects.ts](src/data/projects.ts). If the API call fails, it keeps the last snapshot, so builds never fail because of it. Set `GITHUB_TOKEN` to avoid rate limits.
- The Region dot map is pre-generated from Natural Earth data and committed. To regenerate it, run:

  ```bash
  npm i --no-save topojson-client world-atlas && node scripts/generate-mea-map.mjs
  ```

- `npm run build` finishes with [prerender.mjs](scripts/prerender.mjs). It renders the app to HTML with [entry-server.tsx](src/entry-server.tsx), injects the JSON-LD, and writes `llms.txt` and `sitemap.xml` to `build/`. All three come from [profile.ts](src/data/profile.ts), [projects.ts](src/data/projects.ts) and the career data, so a role change only needs editing there. The last-modified date is the latest commit date.

## WebMCP

[WebMCP](https://github.com/webmachinelearning/webmcp) lets an AI agent running in the browser call tools the page registers instead of scraping it. The site registers four tools in [profile-tools.ts](src/webmcp/profile-tools.ts): `get_profile`, `get_career_history` and `list_open_source_projects` (read-only), and `show_section`, which scrolls to a section. The module loads only when the browser exposes `document.modelContext`. Other browsers don't download it.

WebMCP is still experimental and no browser enables it by default. To try it:

- Locally in Chrome: turn on `chrome://flags/#enable-webmcp-testing`, then call the tools from the [Model Context Tool Inspector](https://chromewebstore.google.com/detail/model-context-tool-inspec/gbpdfapgefenggkahomfgkhfehlcenpd) extension or inspect them in DevTools.
- For visitors: register amgdy.com for the WebMCP origin trial in [Chrome](https://developer.chrome.com/origintrials/#/register_trial/4163014905550602241) or [Edge](https://developer.microsoft.com/en-us/microsoft-edge/origin-trials/trials/0b76fe60-b266-458e-a285-04e375c0c31a), then add each token to `index.html` as `<meta http-equiv="origin-trial" content="TOKEN">`. GitHub Pages can't set response headers, so the meta tag is the only option.

## Deployment

Pushes to `main` trigger the [GitHub Actions deployment workflow](.github/workflows/deploy.yml). The workflow installs dependencies, refreshes the GitHub stats, runs the linter and test suite, creates an optimized, pre-rendered production build, and deploys it to GitHub Pages. After deploying, it pings [IndexNow](https://www.indexnow.org/) so Bing, Yandex and other participating engines recrawl the site. The key file is `public/d4e88cd7d86a4b67794f92004c019991.txt`. It also runs every Monday at 04:17 UTC so the stats stay current.

Production site: [https://amgdy.com](https://amgdy.com/)

_Originally inspired by [michaeldfaber/michaeldfaber.github.io](https://github.com/michaeldfaber/michaeldfaber.github.io)._
