import { ui, type Lang } from '../i18n/ui';

/** "2026-01" becomes "Jan 2026" in English and "січень 2026" in Ukrainian. */
export function formatMonth(yearMonth: string, lang: Lang): string {
  // Formatting the month without the year keeps the Ukrainian name in its
  // dictionary form and leaves out the "р." that Intl adds after a year.
  const month = new Intl.DateTimeFormat(lang, {
    month: lang === 'en' ? 'short' : 'long',
    timeZone: 'UTC',
  }).format(new Date(`${yearMonth}-01`));
  return `${month} ${yearMonth.slice(0, 4)}`;
}

export const formatEnd = (end: string | undefined, lang: Lang) =>
  end ? formatMonth(end, lang) : ui[lang].present;

export const formatDate = (date: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(date);

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
