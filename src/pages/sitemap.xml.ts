import { getAbsoluteLocaleUrl } from 'astro:i18n';
import { languages, type Lang } from '../i18n/ui';
import { getAllPosts, hasBlog } from '../lib/content';

export async function GET() {
  const pages: { path: string; lang: Lang; translated: boolean }[] = [
    ...['', 'experience/', ...((await hasBlog()) ? ['blog/'] : [])].flatMap((path) =>
      languages.map((lang) => ({ path, lang, translated: true })),
    ),
    ...(await getAllPosts()).map(({ slug, lang, translated }) => ({
      path: `blog/${slug}/`,
      lang,
      translated,
    })),
  ];

  const urls = pages.map(({ path, lang, translated }) => {
    const alternates = translated
      ? languages.map(
          (code) =>
            `<xhtml:link rel="alternate" hreflang="${code}" href="${getAbsoluteLocaleUrl(code, path)}"/>`,
        )
      : [];
    return `<url><loc>${getAbsoluteLocaleUrl(lang, path)}</loc>${alternates.join('')}</url>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
