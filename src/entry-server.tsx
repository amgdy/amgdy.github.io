import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export { buildLlmsTxt } from './seo/llms-txt';
export { buildSitemap } from './seo/sitemap';
export { structuredDataScript } from './seo/structured-data';

// Used at build time by scripts/prerender.mjs so crawlers, link previews and agents get real HTML.
export const render = () => renderToString(<StrictMode><App /></StrictMode>);
