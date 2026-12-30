import { getCollection, type CollectionEntry } from 'astro:content';
import { languages, otherLang, type Lang } from '../i18n/ui';

type TranslatedCollection = 'pages' | 'experience' | 'highlights';

/** Entry ids look like "uk/northgrc": the language folder, then the file name. */
function splitId(id: string) {
  const [lang, slug] = id.split('/');
  if (!slug || !languages.includes(lang as Lang)) {
    throw new Error(`Content file "${id}" must be in an "en" or "uk" folder.`);
  }
  return { lang: lang as Lang, slug };
}

/**
 * Entries of one language, keyed by file name. Fails the build when any file is
 * missing its translation. Blog posts are exempt and use `getPosts` instead.
 */
async function getTranslated<C extends TranslatedCollection>(collection: C, lang: Lang) {
  const byLang = {
    en: new Map<string, CollectionEntry<C>>(),
    uk: new Map<string, CollectionEntry<C>>(),
  };
  for (const entry of await getCollection(collection)) {
    const id = splitId(entry.id);
    byLang[id.lang].set(id.slug, entry);
  }
  for (const from of languages) {
    for (const slug of byLang[from].keys()) {
      if (!byLang[otherLang(from)].has(slug)) {
        throw new Error(
          `Missing translation: src/content/${collection}/${otherLang(from)}/${slug}.md`,
        );
      }
    }
  }
  return byLang[lang];
}

export async function getPage(name: string, lang: Lang) {
  const page = (await getTranslated('pages', lang)).get(name);
  if (!page) throw new Error(`Missing page text: src/content/pages/${lang}/${name}.md`);
  return page;
}

export interface Job {
  entry: CollectionEntry<'experience'>;
  /** Plain-language version for the home page. */
  highlight: CollectionEntry<'highlights'> | undefined;
}

/** All jobs, the most recently started first. */
export async function getJobs(lang: Lang): Promise<Job[]> {
  const jobs = await getTranslated('experience', lang);
  const translations = await getTranslated('experience', otherLang(lang));
  const highlights = await getTranslated('highlights', lang);

  for (const slug of highlights.keys()) {
    if (!jobs.has(slug)) throw new Error(`Highlight "${slug}" has no matching job.`);
  }
  for (const [slug, { data }] of jobs) {
    const other = translations.get(slug)?.data;
    for (const field of ['start', 'end', 'concurrent'] as const) {
      if (data[field] !== other?.[field]) {
        throw new Error(`Job "${slug}" has a different "${field}" in each language.`);
      }
    }
  }

  return [...jobs]
    .map(([slug, entry]) => ({ entry, highlight: highlights.get(slug) }))
    .toSorted((a, b) => b.entry.data.start.localeCompare(a.entry.data.start));
}

export interface Post {
  slug: string;
  /** Language the post is written in. */
  lang: Lang;
  translated: boolean;
  entry: CollectionEntry<'blog'>;
}

/** Every version of every post, newest first. */
export async function getAllPosts(): Promise<Post[]> {
  const entries = await getCollection('blog');
  const ids = new Set(entries.map((entry) => entry.id));
  return entries
    .map((entry) => {
      const { lang, slug } = splitId(entry.id);
      return { slug, lang, translated: ids.has(`${otherLang(lang)}/${slug}`), entry };
    })
    .toSorted((a, b) => b.entry.data.date.getTime() - a.entry.data.date.getTime());
}

/** The blog has no pages and no links until the first post, in either language. */
export const hasBlog = async () => (await getCollection('blog')).length > 0;

/** One version of each post: in `lang` when it exists, otherwise the original. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  return (await getAllPosts()).filter((post) => post.lang === lang || !post.translated);
}
