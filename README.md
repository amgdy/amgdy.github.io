# Ahmed Magdy | Copiloteer

[![Website](https://img.shields.io/badge/Website-amgdy.com-80381a?style=flat-square)](https://amgdy.com/)

My professional website and the home of **Copiloteer**. It presents my work as a Senior Cloud & AI Apps Solution Engineer at Microsoft, selected open-source projects, technology expertise, and career history since 2004.

[![Ahmed Magdy, Copiloteer](public/social-preview-copiloteer.png)](https://amgdy.com/)

## Site Highlights

- Responsive, accessible single-page profile
- Selected GitHub projects and professional channels
- Complete career history across software engineering, cloud architecture, technical presales, and AI
- Draggable, automatically moving platform and technology rail with reduced-motion support
- Search and social metadata using Schema.org, Open Graph, and X cards
- Automated testing, production builds, and GitHub Pages deployment

## Technology

- React 18 and TypeScript
- Create React App 5
- React Icons
- Jest and Testing Library
- GitHub Actions and GitHub Pages

## Local Development

Use Node.js 24 and npm:

```bash
npm ci
npm start
```

The development server runs at [http://localhost:3000](http://localhost:3000) by default.

## Validation

Run the same checks used by the deployment workflow:

```bash
npm test -- --watchAll=false --runInBand
npm run build
```

## Deployment

Pushes to `main` trigger the [GitHub Actions deployment workflow](.github/workflows/deploy.yml), which installs dependencies, runs the test suite, creates an optimized production build, and deploys it to GitHub Pages.

Production site: [https://amgdy.com](https://amgdy.com/)

_Originally inspired by [michaeldfaber/michaeldfaber.github.io](https://github.com/michaeldfaber/michaeldfaber.github.io)._
