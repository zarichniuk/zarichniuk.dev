import normalize from 'normalize.css/normalize.css?raw';
import legacy from '../styles/legacy.css?raw';

/**
 * The stylesheet for outdated browsers, see `LegacyStyles.astro`. The files are joined
 * as they are: Astro's own CSS processing may write newer syntax than these browsers know.
 */
export const GET = () =>
  new Response(`${normalize}\n${legacy}`, {
    headers: { 'Content-Type': 'text/css; charset=utf-8' },
  });
