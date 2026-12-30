/**
 * Fails the build when code from a package that isn't approved would reach
 * visitors. It looks at three things:
 *
 * - modules inside the JavaScript sent to browsers
 * - stylesheets that come from a package or `@import` one
 * - files, such as fonts and images, copied out of a package
 *
 * @param {{ approved: string[] }} options
 * @returns {import('astro').AstroIntegration}
 */
export function bundleReview({ approved }) {
  /** Package name to the places it was found in. @type {Map<string, Set<string>>} */
  const found = new Map();

  /** @param {string | undefined} name @param {string} where */
  const record = (name, where) => {
    if (name) found.set(name, (found.get(name) ?? new Set()).add(where));
  };

  return {
    name: 'bundle-review',
    hooks: {
      'astro:config:setup': ({ command, updateConfig }) => {
        if (command !== 'build') return;
        updateConfig({
          vite: {
            plugins: [
              {
                name: 'bundle-review',
                enforce: 'pre',
                transform(code, id) {
                  if (!isStylesheet(id)) return;
                  record(packageFromFile(id), 'stylesheet');
                  for (const [, target = ''] of code.matchAll(CSS_REFERENCE)) {
                    record(packageFromImport(target), `CSS import in ${id.split('/').pop()}`);
                  }
                },
                generateBundle(_, bundle) {
                  for (const file of Object.values(bundle)) {
                    if (file.type === 'asset') {
                      for (const source of file.originalFileNames) {
                        record(packageFromFile(source), file.fileName);
                      }
                    } else if (this.environment.name === 'client') {
                      for (const [id, { renderedLength }] of Object.entries(file.modules)) {
                        if (renderedLength === 0 || id === ASTRO_PLACEHOLDER) continue;
                        record(packageFromFile(id) ?? packageFromVirtual(id), file.fileName);
                      }
                    }
                  }
                },
              },
            ],
          },
        });
      },
      'astro:build:done': ({ logger }) => {
        const rejected = [...found].filter(([name]) => !approved.includes(name));
        if (rejected.length > 0) {
          const list = rejected.map(([name, where]) => `  ${name} (${[...where].join(', ')})`);
          throw new Error(
            `Packages in the bundle that Mykola has not approved:\n${list.join('\n')}`,
          );
        }
        logger.info(`Packages that reach visitors: ${[...found.keys()].join(', ') || 'none'}`);
      },
    },
  };
}

// Astro builds this empty module when a site has no scripts, then deletes it.
const ASTRO_PLACEHOLDER = '\0virtual:astro:noop';

const CSS_REFERENCE = /(?:@import\s+(?:url\(\s*)?|url\(\s*)["']?([^"')\s;]+)/g;

/** @param {string} id */
const isStylesheet = (id) => /\.css($|\?)|[?&]type=style/.test(id);

/** The package a file belongs to. Undefined for our own files. @param {string} file */
const packageFromFile = (file) => {
  const parts = file.split('node_modules/');
  return parts.length > 1 ? packageName(parts.at(-1) ?? '') : undefined;
};

/** Bundlers mark the helpers they add with a null byte, as in "\0vite/preload-helper.js". @param {string} id */
const packageFromVirtual = (id) => (id.startsWith('\0') ? packageName(id.slice(1)) : undefined);

/** "normalize.css" is a package. "./x.css", "/x.svg", "#id" and "data:" are not. @param {string} target */
const packageFromImport = (target) =>
  /^(?:[./#]|[a-z][a-z\d+.-]*:)/i.test(target) ? undefined : packageName(target);

/** @param {string} path */
const packageName = (path) =>
  path
    .split('/', path.startsWith('@') ? 2 : 1)
    .join('/')
    .split('?')[0];
