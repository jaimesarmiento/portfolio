import type { APIRoute } from 'astro';
import { homePath, locales } from '../i18n';

// One page per language, each listing its translations, once a public SITE_URL exists.
export const GET: APIRoute = ({ site }) => {
  const urls = site
    ? locales
        .map((locale) => {
          const alternates = locales
            .map(
              (code) =>
                `    <xhtml:link rel="alternate" hreflang="${code}" href="${new URL(homePath[code], site).href}"/>\n`,
            )
            .join('');
          return `  <url>\n    <loc>${new URL(homePath[locale], site).href}</loc>\n${alternates}  </url>\n`;
        })
        .join('')
    : '';
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
