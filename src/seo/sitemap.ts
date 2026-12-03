import { PROFILE, SITE_URL } from '../data/profile';

export const buildSitemap = (modified: string) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE_URL}</loc>
    <lastmod>${modified}</lastmod>
    <image:image>
      <image:loc>${SITE_URL}${PROFILE.portrait.path}</image:loc>
    </image:image>
  </url>
</urlset>
`;
