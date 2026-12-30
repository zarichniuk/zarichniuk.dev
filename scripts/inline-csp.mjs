import { createHash } from 'node:crypto';
import { glob, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

/**
 * Allows the site's own inline scripts and styles in the Content-Security-Policy,
 * each by the hash of its content, so every other inline one stays blocked.
 * The hashes replace the placeholders in `public/_headers` after the build.
 *
 * @returns {import('astro').AstroIntegration}
 */
export function inlineCsp() {
  return {
    name: 'inline-csp',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const hashes = { script: new Set(), style: new Set() };
        for await (const file of glob('**/*.html', { cwd: root })) {
          const html = await readFile(root + file, 'utf8');
          for (const [, tag, attributes = '', content] of html.matchAll(INLINE)) {
            if (/\ssrc=/.test(attributes)) continue;
            const hash = createHash('sha256').update(content).digest('base64');
            hashes[tag].add(`'sha256-${hash}'`);
          }
        }

        const headersFile = `${root}_headers`;
        let headers = await readFile(headersFile, 'utf8');
        for (const [tag, values] of Object.entries(hashes)) {
          const placeholder = `{inline-${tag}-hashes}`;
          if (!headers.includes(placeholder)) {
            throw new Error(`public/_headers has no ${placeholder}.`);
          }
          headers = headers.replace(placeholder, [...values].toSorted().join(' '));
        }
        // Cloudflare ignores longer lines, which would drop the whole policy.
        if (headers.split('\n').some((line) => line.length > 2000)) {
          throw new Error('A line in _headers is over the 2,000 characters Cloudflare allows.');
        }
        await writeFile(headersFile, headers);
        logger.info(`Allowed ${hashes.script.size} inline scripts, ${hashes.style.size} styles`);
      },
    },
  };
}

const INLINE = /<(script|style)(\s[^>]*)?>([\s\S]*?)<\/\1>/g;
