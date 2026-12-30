import { languages, type Lang } from './ui';

/** Paths for a `[...lang]` page: English at `/`, Ukrainian at `/uk/`. */
export const langPaths = () =>
  languages.map((lang) => ({ params: { lang: langParam(lang) }, props: { lang } }));

export const langParam = (lang: Lang) => (lang === 'en' ? undefined : lang);
