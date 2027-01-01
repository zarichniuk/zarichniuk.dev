import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { globSync } from 'node:fs';

const site = 'https://zarichniuk.dev';

// Every blog post is tested as soon as its file exists.
const posts = globSync('{en,uk}/*.md', { cwd: 'src/content/blog' }).map((file) => {
  const [lang = '', slug = ''] = file.replace(/\.md$/, '').split('/');
  return { path: `${lang === 'uk' ? '/uk' : ''}/blog/${slug}/`, lang };
});
const hasBlog = posts.length > 0;

// Each page as [English path, Ukrainian path].
const pairs: [string, string][] = [
  ['/', '/uk/'],
  ['/experience/', '/uk/experience/'],
];
if (hasBlog) pairs.push(['/blog/', '/uk/blog/']);

const pages = [
  ...pairs.flatMap(([en, uk]) => [
    { path: en, lang: 'en' },
    { path: uk, lang: 'uk' },
  ]),
  ...posts,
];
const notFound = [
  { path: '/missing/', lang: 'en', heading: 'Page not found' },
  { path: '/uk/missing/', lang: 'uk', heading: 'Сторінку не знайдено' },
];
// Without posts, the blog doesn't exist.
if (!hasBlog) {
  notFound.push(
    { path: '/blog/', lang: 'en', heading: 'Page not found' },
    { path: '/uk/blog/', lang: 'uk', heading: 'Сторінку не знайдено' },
  );
}

for (const { path, lang } of [...pages, ...notFound]) {
  test.describe(path, () => {
    test('has one main heading and the right language', async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    });

    for (const colorScheme of ['light', 'dark'] as const) {
      test(`has no accessibility violations in the ${colorScheme} theme`, async ({ page }) => {
        await page.emulateMedia({ colorScheme });
        await page.goto(path);
        const { violations, passes } = await new AxeBuilder({ page })
          // The AAA contrast rule, 7:1, is off by default. This goes before `withTags`,
          // which it would otherwise reset.
          .options({ rules: { 'color-contrast-enhanced': { enabled: true } } })
          .withTags([
            'wcag2a',
            'wcag2aa',
            'wcag2aaa',
            'wcag21a',
            'wcag21aa',
            'wcag22aa',
            'best-practice',
          ])
          .analyze();
        expect(violations).toEqual([]);
        expect(passes.map(({ id }) => id)).toContain('color-contrast-enhanced');
      });
    }

    test('has at most 80 characters in a line', async ({ page }) => {
      await page.goto(path);
      const longLines = await page.evaluate(async () => {
        await document.fonts.ready;
        const long: string[] = [];
        for (const block of document.querySelectorAll('p, li, h1, h2, h3, figcaption')) {
          const texts = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
          const range = document.createRange();
          let line = '';
          let end = 0;
          const finishLine = () => {
            if (line.trim().length > 80) long.push(line);
            line = '';
          };
          for (let node = texts.nextNode(); node; node = texts.nextNode()) {
            for (const [index, character] of [...(node.textContent ?? '')].entries()) {
              range.setStart(node, index);
              range.setEnd(node, index + 1);
              const box = range.getBoundingClientRect();
              // Spaces that the browser doesn't draw have no width.
              if (box.width === 0) continue;
              // A new line starts to the left of where the last character ended.
              if (box.left < end - 1) finishLine();
              line += character;
              end = box.right;
            }
          }
          finishLine();
        }
        return long;
      });
      expect(longLines).toEqual([]);
    });

    for (const textSize of ['100%', '200%']) {
      test(`fits a 320 px screen with ${textSize} text`, async ({ page }) => {
        await page.setViewportSize({ width: 320, height: 640 });
        await page.goto(path);
        const overflow = await page.evaluate(async (size) => {
          // The same as a larger text size in the settings of the browser or the phone.
          document.documentElement.style.fontSize = size;
          await document.fonts.ready;
          return document.documentElement.scrollWidth - document.documentElement.clientWidth;
        }, textSize);
        expect(overflow).toBe(0);
      });
    }
  });
}

for (const [en, uk] of pairs) {
  test(`${en} and ${uk} link to each other`, async ({ page }) => {
    for (const path of [en, uk]) {
      await page.goto(path);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', site + path);
      for (const [code, target] of [
        ['en', en],
        ['uk', uk],
        ['x-default', en],
      ]) {
        await expect(page.locator(`link[hreflang="${code}"]`)).toHaveAttribute(
          'href',
          `${site}${target}`,
        );
      }
    }

    await page.goto(en);
    await page.getByRole('link', { name: 'Українська' }).click();
    await expect(page).toHaveURL(uk);
    await page.getByRole('link', { name: 'English' }).click();
    await expect(page).toHaveURL(en);
  });
}

for (const { path } of pages.filter((page) => !page.path.endsWith('/blog/'))) {
  test(`${path} has a description for search results`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /\S/);
  });
}

for (const { path, contact, experience } of [
  { path: '/', contact: 'Contact', experience: 'Full technical experience' },
  { path: '/uk/', contact: 'Контакти', experience: 'Детальний технічний досвід' },
]) {
  test(`${path} has a contact heading and a link name without an arrow`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 2, name: contact })).toBeVisible();
    await expect(page.getByRole('link', { name: experience, exact: true })).toBeVisible();
  });
}

for (const { path, lang } of posts) {
  test(`${path} marks the blog as the current section and leads back to it`, async ({ page }) => {
    await page.goto(path);
    const blog = lang === 'uk' ? '/uk/blog/' : '/blog/';
    await expect(page.locator('header [aria-current]')).toHaveAttribute('href', blog);
    await page.locator('article a').first().click();
    await expect(page).toHaveURL(blog);
  });
}

for (const { path, lang, heading } of notFound) {
  test(`${path} is a 404 page in "${lang}"`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
  });
}

test('the experience page lists every job, newest first', async ({ page }) => {
  await page.goto('/experience/');
  const starts = page.locator('article time:first-of-type');
  await expect(starts).toHaveCount(12);
  await expect(starts.first()).toHaveText('Jan 2026');
  await expect(starts.last()).toHaveText('Oct 2011');
});

for (const path of ['/experience/', '/uk/experience/']) {
  test(`${path} shows a single duty as a paragraph, not a list`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('article ul').first()).toBeVisible();
    await expect(page.locator('article li:only-child')).toHaveCount(0);
  });

  test(`${path} shows code as code, without backticks`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('main')).not.toContainText('`');
    await expect(page.locator('.stack code')).toHaveText(['postMessage', 'postMessage']);
  });
}

test(`the blog is ${hasBlog ? 'linked and in the sitemap' : 'not mentioned without posts'}`, async ({
  page,
  request,
}) => {
  for (const { path } of [...pages, ...notFound]) {
    await page.goto(path);
    const links = await page.locator('header a[href$="/blog/"]').count();
    expect(links > 0).toBe(hasBlog);
    if (!hasBlog) await expect(page.locator('a[href*="/blog/"]')).toHaveCount(0);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap.includes('/blog/')).toBe(hasBlog);
});

test('Ukrainian dates use full month names', async ({ page }) => {
  await page.goto('/uk/experience/');
  await expect(page.getByText('січень 2026 – дотепер')).toBeVisible();
});

for (const path of ['/', '/uk/', '/experience/', '/uk/experience/']) {
  test(`${path} starts with NorthGRC, Enverus and Sezam4Mam`, async ({ page }) => {
    await page.goto(path);
    // On the home page, a list of posts can follow the jobs.
    const jobs = page.locator('.entries').first().locator('article');
    await expect(jobs).toHaveCount(path.endsWith('experience/') ? 12 : 3);
    for (const [index, company] of ['NorthGRC', 'Enverus', 'Sezam4Mam'].entries()) {
      await expect(jobs.nth(index)).toContainText(`${company} ·`);
    }
  });
}

test('the skip link is the first stop and leads to the content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

for (const { system, other, name, back } of [
  { system: 'light', other: 'dark', name: 'Switch to dark theme', back: 'Switch to light theme' },
  { system: 'dark', other: 'light', name: 'Switch to light theme', back: 'Switch to dark theme' },
] as const) {
  test(`the theme switch overrides a ${system} system theme and goes back`, async ({ page }) => {
    const background = () =>
      page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
    const colors = { light: 'rgb(250, 250, 247)', dark: 'rgb(21, 24, 22)' };

    await page.emulateMedia({ colorScheme: system });
    await page.goto('/');
    expect(await background()).toBe(colors[system]);

    await page.getByRole('button', { name }).click();
    expect(await background()).toBe(colors[other]);

    // The choice lasts for the visit, on every page.
    await page.getByRole('link', { name: 'Experience', exact: true }).click();
    await expect(page).toHaveURL('/experience/');
    expect(await background()).toBe(colors[other]);

    // Back to the system theme, which the page then follows again.
    await page.getByRole('button', { name: back }).click();
    expect(await background()).toBe(colors[system]);
    await page.emulateMedia({ colorScheme: other });
    expect(await background()).toBe(colors[other]);
  });
}

test('the theme switch is hidden without scripts', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Українська' })).toBeVisible();
  await expect(page.getByRole('button')).toHaveCount(0);
  await context.close();
});

test('both alphabets use the site typeface', async ({ page }) => {
  await page.goto('/uk/');
  const loaded = await page.evaluate(async () => {
    await document.fonts.ready;
    const faces = [...document.fonts].filter((face) => face.status === 'loaded');
    return faces.map((face) => face.unicodeRange.includes('U+400-45F'));
  });
  expect(loaded).toContain(true);
  expect(loaded).toContain(false);
});

for (const { path } of [...pages, ...notFound]) {
  test(`${path} puts components over base styles over normalize.css`, async ({ page }) => {
    await page.goto(path);
    // Layers get their priority from the order in which they first appear.
    const layers = await page.evaluate(() => {
      const names = [...document.styleSheets].flatMap((sheet) =>
        [...sheet.cssRules].flatMap((rule) => {
          if (rule instanceof CSSLayerStatementRule) return [...rule.nameList];
          if (rule instanceof CSSLayerBlockRule) return [rule.name];
          // Astro's inline font styles are outside the layers and set only the typeface.
          return sheet.href ? ['(no layer)'] : [];
        }),
      );
      return [...new Set(names)];
    });
    expect(layers).toEqual(['normalize', 'base', 'components']);
  });
}

for (const { path, name } of [
  { path: '/', name: 'Mykola Zarichniuk' },
  { path: '/uk/', name: 'Микола Зарічнюк' },
]) {
  test(`${path} shows the portrait above the name on phones and beside it on desktop`, async ({
    page,
  }) => {
    await page.goto(path);
    const portrait = page.getByRole('img', { name });
    await expect(portrait).toHaveJSProperty('complete', true);
    await expect(portrait).not.toHaveJSProperty('naturalWidth', 0);

    const boxes = async () => {
      const image = await portrait.boundingBox();
      const heading = await page.getByRole('heading', { level: 1 }).boundingBox();
      if (!image || !heading) throw new Error('The portrait or the name is not visible.');
      return { image, heading };
    };
    const desktop = await boxes();
    expect(desktop.image.x).toBeGreaterThan(desktop.heading.x + desktop.heading.width);

    await page.setViewportSize({ width: 390, height: 844 });
    const phone = await boxes();
    expect(phone.heading.y).toBeGreaterThan(phone.image.y + phone.image.height);
  });
}

test('pages load without script files, legacy styles, errors or other sites', async ({
  page,
  baseURL,
}) => {
  const problems: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text());
  });
  page.on('request', (request) => {
    const isOurs = request.url().startsWith(`${baseURL}/`);
    const isLegacy = request.url().endsWith('/legacy.css');
    if (request.resourceType() === 'script' || isLegacy || !isOurs) problems.push(request.url());
  });
  for (const { path } of pages) await page.goto(path);
  expect(problems).toEqual([]);
});

test('every icon in the page head exists', async ({ page, request }) => {
  await page.goto('/uk/experience/');
  const icons = page.locator('link[rel=icon], link[rel=apple-touch-icon]');
  await expect(icons).toHaveCount(3);
  for (const icon of await icons.all()) {
    const response = await request.get((await icon.getAttribute('href')) ?? '');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toMatch(/^image\//);
  }
});

test('the stylesheet for outdated browsers exists', async ({ request }) => {
  const response = await request.get('/legacy.css');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('text/css');
  // Without normalize.css and our own styles, the file is not complete.
  expect(await response.text()).toMatch(/normalize\.css v8[\s\S]*\.skip-link/);
});

test('security and cache headers are set', async ({ request }) => {
  const page = await request.get('/');
  expect(page.headers()['content-security-policy']).toContain("default-src 'none'");
  expect(page.headers()['content-security-policy']).toMatch(/script-src 'sha256-[^;]+;/);
  expect(page.headers()['content-security-policy']).not.toContain('unsafe-inline');
  expect(page.headers()['x-content-type-options']).toBe('nosniff');

  const stylesheet = /\/_astro\/[^"]+\.css/.exec(await page.text())?.[0] ?? '';
  const css = await request.get(stylesheet);
  expect(css.headers()['cache-control']).toBe('public, max-age=31536000, immutable');
});
