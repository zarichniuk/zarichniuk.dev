# zarichniuk.dev: plan

Personal website of Mykola Zarichniuk: a short bio, professional experience and a small blog, in English and Ukrainian.

**Status:** the skeleton (step 5) is on `main`: every page in both languages with plain styling, tests and CI. Cloudflare is connected and deploys it to `zarichniuk.dev`. From the design (step 6), all pages are built, with `legacy.css` for outdated browsers. Next: Mykola checks old browsers, then the first post (step 7). Mykola approved the Ukrainian text and may still adjust it right before launch.

_Last updated: 2027-01-01_

## 1. Decided

| Topic | Decision |
| --- | --- |
| Goal | Professional profile first: experience leads, the blog adds personality |
| Audience | Two audiences: the home page speaks to business owners looking for engineering help (plain language, practical business value, minimal jargon); the detailed experience page speaks to recruiters and hiring teams (roles, technical scope, stack) |
| Name | "Mykola Zarichniuk" in English and as the git author, "Микола Зарічнюк" in Ukrainian |
| Content | Short bio, work experience, blog |
| Experience | The home page shows the three latest assignments written for business owners (what the product is, what I am responsible for, and why it matters to the business), then a link to the detailed experience timeline page covering every job for recruiters. Both pages list jobs by start date, newest first: NorthGRC, Enverus, Sezam4Mam, then the rest |
| Blog | At `/blog/`. It has no pages, links or sitemap entries until the first post exists, and then appears on its own. The article about Mykola's path is the first post and is linked from the bio. Other stories are separate posts |
| Work details | No client names or internal employer metrics anywhere. Remote roles note "B2B contract" alongside "remote". On the home page, the three latest assignments are written in plain, non-technical language for business owners. On the detailed experience page, each job shows the position, technical duties and stack for recruiters. The Blue Yonder data grid story becomes a technical blog post later |
| CV | No download. Available on request by email |
| Public contacts | `mykola@zarichniuk.dev` and LinkedIn. No phone number and no GitHub link |
| Languages | English and Ukrainian. Bio, experience and interface always exist in both |
| Posts and languages | A post may be published in one language and translated later. Until then it is labelled with its language |
| URLs | English at `/`, Ukrainian at `/uk/`, visible switcher, no automatic redirect |
| Stack | Astro + TypeScript |
| Package manager | pnpm, pinned in `package.json` and `mise.toml` |
| Hosting | Cloudflare |
| Domain | `zarichniuk.dev`, bought through Cloudflare, DNS in the same account |
| Repository | Public GitHub repo `zarichniuk.dev` under the personal account `zarichniuk`. CV PDF and drafts stay out of it |
| Design | Mykola designs in Google Stitch from a written brief, based on real text in both languages |
| Design handoff | `DESIGN.md` plus mobile and desktop screens for home, experience timeline, blog list and single post. Exported to `drafts/design/`; start with its `README.md`. The exported HTML is a visual reference only, and where it differs from this plan, this plan wins |
| Voice | First person, plain and friendly for the bio and blog; concise lists of duties (not "I"-centric) for work experience. The home page avoids engineering jargon so business owners can read it easily; the detailed experience page keeps technical scope and technology names (in English) for recruiters. Agents draft both languages, Mykola approves the Ukrainian line by line |
| Photo | One portrait on the home page, supplied by Mykola. The site uses `src/assets/portrait.jpg`, an 880×1100 crop without metadata. The full-size original stays in `drafts/design/uploads/image-c6f49a.png` |
| Look | Calm and text-focused. The exported design uses the "Pine" colours and the Source Serif 4 typeface. Light and dark themes follow the system, with a manual 2-state switch stored in `sessionStorage` |
| Styling | Own CSS on top of `normalize.css`. No Tailwind or similar |
| Browsers | A modern site built with current web platform features, following the Modern Web Guidance skill, plus separate CSS for outdated browsers, including Internet Explorer 11 |
| Old browser testing | Not automated. Mykola checks old browsers himself |
| Dependencies | **Every package must be confirmed by Mykola before it is added**, and everything that ends up in the bundle is strictly reviewed |
| Accessibility | WCAG 2.2 level AAA |
| Extras | None: no analytics, contact form, comments, newsletter or RSS |
| Delivery | Pull requests run type checks, lint, build, Playwright and accessibility tests, and get a preview link. Updating `main` publishes. GitHub Actions checks, Cloudflare deploys |
| Git history | Linear, rebase only. The GitHub repository allows only "Rebase and merge", and a ruleset blocks merge commits on every branch |
| Commits and license | Commits use `mykola@zarichniuk.dev`. Root `LICENSE` is a plain standard MIT License (for GitHub detection), while `README.md` notes that MIT covers source code and text/photos are all rights reserved. Footer line (year rendered at build time): EN `© 2026 Mykola Zarichniuk. Code: MIT License. Text and photos: all rights reserved.` / UK `© 2026 Микола Зарічнюк. Код: ліцензія MIT. Тексти й фото: усі права захищено.` |
| Version 1 | Bio, experience and one finished post, "How I learned programming". No fixed deadline |

## 2. What exists today

- The CV (PDF, 6 pages, English only), which is the source for the bio and experience.
- Rules for all coding agents in `AGENTS.md`. `CLAUDE.md` imports it for Claude Code, and Antigravity reads it directly.
- The `grill-me` and `grilling` skills in `.agents/skills/`, linked from `.claude/skills/` and pinned in `skills-lock.json`.
- The Modern Web Guidance plugin, enabled for Claude Code in `.claude/settings.json` and installed in Antigravity.
- The finished design, exported from Stitch to `drafts/design/`: `DESIGN.md`, HTML and light and dark screenshots of all eight screens, component samples and the portrait. It is ignored by git because it contains draft text, so it exists only on Mykola's computer.
- The Astro skeleton: all pages in both languages, content collections, the bundle review, Playwright and accessibility tests, and the GitHub Actions workflow.
- The design foundation: colours and sizes as custom properties in `src/styles/global.css`, Source Serif 4, the header, the footer and the theme switch.
- The home page, with the portrait and the job and post entries, the experience page, the blog list, the blog post page and the 404 pages.
- `legacy.css` for outdated browsers. Not included yet: the link from the bio to the first post, social preview images and `Person` structured data.

## 3. Content

### Bio

Source facts from the CV:

- Lead Front-End Engineer and Front-End Architect with fullstack experience, 15 years in commercial development.
- Focus: React and TypeScript architecture, legacy modernization, governed AI-assisted development, testing strategy.
- MSc in Applied Mathematics, Khmelnytskyi National University (2004–2010).
- Based in Ukraine, works remotely. Ukrainian (native), English (C2).

### Experience

| Period | Role | Company |
| --- | --- | --- |
| Jan 2026 – present | Lead Front-End Engineer / Front-End Architect | NorthGRC |
| Dec 2024 – Dec 2025 | Senior Full-Stack Developer | Enverus |
| Nov 2024 – present | Full-Stack Engineer & Architect (Sole Developer, side project) | Sezam4Mam |
| Dec 2023 – Dec 2024 | Senior Front-End Developer | Blue Yonder |
| Aug 2021 – Dec 2023 | Senior Front-End Developer | HireVue |
| Oct 2020 – Aug 2021 | Senior Front-End Developer | Blue Yonder |
| Aug 2019 – Jun 2020 | Front-End Developer | AllyO (acquired by HireVue) |
| Aug 2017 – Aug 2019 | Front-End Developer | Global Daily Fantasy Sports |
| Sep 2016 – Dec 2017 | Teacher and Front-End Mentor (concurrent) | Stfalcon IT Academy |
| Feb 2015 – Aug 2017 | Front-End Developer | CoreValue (now Avenga) |
| Sep 2013 – Feb 2015 | Front-End Developer, then Team Lead | RexSoft |
| Oct 2011 – Sep 2013 | Freelance Web Developer | Self-employed |

The CV is dense and keyword-heavy because it is written for recruiters and screening software. The site splits its copy by audience: the home page (bio and three latest assignments) is written for business owners in plain language focused on practical problems and business value, while the detailed experience page is a concise, recruiter-friendly technical breakdown of every role.

### Blog

1. **How I learned programming:** the overview of Mykola's path, and the launch post.
2. **My first steps:** early paid work, from 2011.
3. **Making a 12,500-cell data grid fast:** technical post, later.

The CV gives only the outline: an applied mathematics degree, then freelancing with jQuery, PHP and MODX from 2011. The stories come from Mykola through an interview in Ukrainian, and the English version follows.

## 4. Findings that affect the build

1. **Use Cloudflare Workers static assets, not Pages.** Cloudflare now steers new projects there. A fully static Astro build needs no adapter and no Worker script. Security headers go in a plain `_headers` file. ([headers](https://developers.cloudflare.com/workers/static-assets/headers/), [Pages comparison](https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/))
2. **Pin TypeScript to 6.x.** TypeScript 7 is current (7.1.2), but `@astrojs/check` 0.9.12 only accepts 5.x or 6.x, so `.astro` files can't be type-checked with 7 yet.
3. **Versions as of 2026-12-28:** Astro 7.5.3 (needs Node 22.23.4 or newer; 24.21.0 is installed), Wrangler 4.177.0.
4. **Astro has i18n routing built in**, so two languages need no extra library. ([docs](https://docs.astro.build/en/guides/internationalization/))
5. **Stitch can export a `DESIGN.md`** with design rules written for coding agents, which suits the planned handoff. ([Google](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/))
6. **`origin` must use the `github.com-personal` SSH host**, so that pushes go through the personal account.
7. **The repo is public**, so its full history is too. The CV PDF and drafts go into `.gitignore` before the first commit.
8. **Internet Explorer 11 limits the CSS and scripts.** It ignores CSS custom properties, modern grid, `prefers-color-scheme`, WOFF2 fonts, WebP and AVIF images, and `type="module"` scripts, which is how Astro ships its scripts. `normalize.css` 8.0.1 supports IE 10+, and Astro's default scoped styles use attribute selectors, which IE 11 understands.
9. **[Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance) is an official Chrome team skill** with guides on current web practices. By default it uses features that are widely available in browsers and adds fallbacks for newer ones. IE 11 is outside that scope, so the support for it is our own. The skill is a development tool, runs the latest version from npm when used, and adds nothing to the bundle.
10. **The Content-Security-Policy blocks inline styles and scripts, except our own.** The theme script and Astro's font styles are inline. `scripts/inline-csp.mjs` adds the hash of each to `_headers` during the build, so new inline scripts need no extra work. Inline `style` attributes stay blocked. Astro's code highlighting (Shiki) writes them, so `scripts/code-classes.mjs` turns them into classes. Cloudflare Web Analytics, which Cloudflare can add to pages on its own, is blocked too. It is not wanted and has to stay disabled in the Cloudflare dashboard, otherwise every page logs an error.
11. **pnpm blocks install scripts and very new releases by default.** The scripts of `esbuild` and `workerd` stay blocked, since both work without them. pnpm chose Astro 7.5.4 because 7.5.5 was one day old.
12. **Astro can load a page's stylesheets in any order**, and cascade layers take their priority from the order in which they first appear. `Base.astro` therefore sets the layer order inline, before every stylesheet, and a test checks it on each page.

## 5. Approach

- **Pages:** home (bio, short experience, latest posts, contacts), experience timeline, blog list, single post, 404. Each exists in both languages.
- **Language switcher:** single link showing only the alternate language (`Українська` / `English`); opens the same page in the other language, or the blog list when a post has no translation.
- **Deployment:** Cloudflare Workers Builds is connected to the GitHub repository. `main` goes live at `https://zarichniuk.dev`, set as a custom domain in `wrangler.jsonc`, and at `https://zarichniuk-dev.zarichniuk-dev.workers.dev`. Every other branch gets a preview at `https://<branch>-zarichniuk-dev.zarichniuk-dev.workers.dev`, linked from its pull request. The `workers.dev` addresses are public but hidden from search engines. The build settings (`pnpm build`, preview builds on, no Cloudflare Access) live in the Cloudflare dashboard, not in this repository.
- **Domain:** `www.zarichniuk.dev` redirects to `zarichniuk.dev`. The redirect rule, the proxied `www` DNS record it needs and "Always Use HTTPS" live in the Cloudflare dashboard, not in this repository.
- **Content storage:** Markdown in Astro content collections with typed schemas, one file per language. No CMS or database.
- **Images in posts:** Markdown images sit next to the post and become WebP. A caption needs `<figure>` around the image and `<figcaption>`, with empty lines around the Markdown. The JPEG or PNG fallback for outdated browsers is still to be added, with the first post that has an image.
- **Icons:** Mykola's logo in `public/`: `favicon.svg` for modern browsers, light and dark, `favicon.ico` (16, 32 and 48 px) for old ones and `apple-touch-icon.png` for iPhones. Lines are thicker than in the original logo, to stay readable at 16 px. The `.ico` and `.png` were made once from the SVG with `sharp`, which Astro includes.
- **Rendering:** fully static, with almost no client-side JavaScript.
- **SEO:** `hreflang` links, sitemap, social preview images, `Person` structured data.
- **Accessibility:** AAA shapes the design, so it goes into the Stitch brief: text contrast of at least 7:1 (4.5:1 for large text) in both themes, targets of at least 44×44 px, focus-visible skip link and thick focus outlines (≥3 px with offset), lines of up to 80 characters, reflow down to 320 px minimum width without horizontal page scroll, also with text at 200%, no decorative animations, and link text that makes sense on its own. Automated tests cover only part of AAA, so each page also gets a manual review.
- **Quality:** Lighthouse 95+, and a check that fails the build when a required translation is missing (posts are exempt).
- **Modern CSS:** all of it, `normalize.css` included, sits in CSS cascade layers (`@layer`), with design tokens from `DESIGN.md` as custom properties and Astro scoped styles per component. Single centered reading column (~720–760 px max width, 320 px min width). Browsers without `@layer` skip it completely.
- **Outdated browsers:** a tiny script in the page head checks for `light-dark()`, the newest CSS feature the design can't do without. Where it is missing, it loads `legacy.css` (`normalize.css` plus a simple light-theme layout). Browsers from about 2022 to 2024, such as Safari on iOS 15 and 16, know `@layer` but not everything inside it, so `legacy.css` first cancels the modern styles with `all: revert`. Half-supported modern styles therefore never break a page. Modern browsers never download the file. There is no `legacy.js`, because nothing needs it. The HTML is the same for everyone, and images have a JPEG or PNG fallback. Without JavaScript, browsers without `@layer` show the plain page.
- **Without JavaScript:** all text, images, links, the visible two-row mobile header and the language switcher still work. The 2-state theme switch appears only where its script runs, storing manual overrides in `sessionStorage`.
- **Bundle review:** a small Astro integration of our own (`scripts/bundle-review.mjs`) fails the build when the built site contains code from a package that isn't on the approved list. The current list for the bundle is `normalize.css` only.
- **Fonts:** self-hosted through Astro's built-in fonts API, no package. One self-hosted family (Source Serif 4, from the Stitch design) for headings, body and UI, paired with the system monospace stack for code; must support Ukrainian Cyrillic, including ґ, є, і and ї. The build downloads the font files from Google Fonts, and visitors get them only from our own domain. Weights 400 and 600 are included, upright and italic. Italic is downloaded only by pages that use it.

### Confirmed packages

| Package | Purpose | Ships to visitors |
| --- | --- | --- |
| `astro` | The framework. Brings `sharp` for image optimization | No |
| `normalize.css` 8.0.1 | Consistent base styles. 6 KB before compression, no dependencies | **Yes** |
| `typescript` 6.0.3 | Type checking | No |
| `@astrojs/check` | Type checking inside `.astro` files | No |
| `wrangler` | Cloudflare deploys and local preview | No |
| `@playwright/test` | Browser tests | No |
| `@axe-core/playwright` | Accessibility tests | No |
| `oxlint` | Linting, with no dependencies of its own | No |
| `prettier`, `prettier-plugin-astro` | Formatting | No |

Deliberately left out: Tailwind, React, MDX, the Cloudflare adapter and `@astrojs/sitemap` (the sitemap is small enough to write by hand).

## 6. Steps

1. **Discovery:** finish the grill-me interview and record the answers here.
2. **Repository:** `git init`, `.gitignore`, create the GitHub repo under the personal account, first push.
3. **Content:** write the bio and experience in English, then Ukrainian — business-owner-friendly copy for the home page, recruiter-friendly copy for the detailed experience page. In progress.
4. **Design:** Stitch brief based on the real content, then screens (mobile and desktop) and `DESIGN.md`. Done, exported to `drafts/design/`.
5. **Skeleton:** Astro project, i18n routing, content schemas, CI, and a deploy to a preview URL. Done.
6. **Build:** implement the pages from the design in `drafts/design/`, in parts:
   1. Foundation: colours, typeface, text sizes, header, footer, skip link and theme switch. Done.
   2. Home page, with the portrait and the job and post entries. Done.
   3. Experience page. Done.
   4. Blog list, blog post (italic, quotes, images, code colours) and 404 pages. Done.
   5. `legacy.css`. Built, and Mykola checks old browsers.
7. **First post:** interview Mykola for "How I learned programming" once the basic site works, then write it in Ukrainian and English.
8. **Launch:** Mykola's check with VoiceOver in Safari and last look at the Ukrainian text. The domain, the `www` redirect, HTTPS, and the accessibility and performance review are done. The blog pages need their own review once the first post exists, and the blog list a description for search results.

### Starting the skeleton

- Work on a new branch, `skeleton`, and finish it with a rebased pull request.
- Install only the packages listed in section 5. Anything else needs Mykola's confirmation first.
- Use the approved texts from `drafts/bio-and-experience-home.md` (home page) and `drafts/experience-full-technical.md` (detailed technical experience page). The `drafts/` folder is ignored by git and exists only on Mykola's computer. It also holds the Stitch brief and the interview questions.
- Build every page in both languages with plain styling. The design is applied in step 6, from `drafts/design/`.
- Use the Modern Web Guidance skill for HTML, CSS and browser scripts.
- Show the result locally first.

## 7. Open questions

None block the start.

**GitHub email settings:** "Keep my email addresses private" stays on, so that GitHub doesn't write the personal address into rebased commits. "Block command line pushes that expose my email" stays off, because it also blocks pushes with `mykola@zarichniuk.dev`, which is meant to be public.

## 8. Decision log

| Date | Decision |
| --- | --- |
| 2026-12-28 | Initial constraints recorded (section 1) |
| 2026-12-28 | Round 1 settled: goal, work details, contacts, note languages, URLs, repo, domain, design handoff, version 1 scope |
| 2026-12-28 | Round 2 settled: CV, job detail, voice, photo, look, extras, own CSS, package approval, delivery, commits and license |
| 2026-12-28 | Round 3 settled: name, blog, two-level experience, normalize.css, IE 11 support, package list, bundle review |
| 2026-12-28 | Round 4 settled: modern site with separate legacy files, manual old browser checks, three detailed jobs on the home page |
| 2026-12-28 | Plan approved. RSS dropped, accessibility target raised to AAA |
| 2026-12-28 | Bio and experience texts approved. The first post is written after the basic site is ready, before launch |
| 2026-12-28 | The project is worked on with both Claude Code and Antigravity. Shared rules live in `AGENTS.md`, shared skills in `.agents/skills/` |
| 2026-12-28 | Stitch brief refined via grill-me: dropped external reference sites; left palette and typeface open for Stitch variants (one self-hosted font + system monospace); locked single centered column (`320 px` min width), visible two-row mobile header, alternate-only language switch, 2-state theme toggle in `sessionStorage`, neutral portrait placeholder, typographic timeline, and minimal zero-JS blog rules |
| 2026-12-29 | Redesigned content strategy by audience: home page (bio and three latest assignments) targets business owners in plain, jargon-free language; the detailed experience timeline page targets recruiters with technical duties and stack. Work experience entries use concise lists of duties instead of "I"-centric phrasing |
| 2026-12-30 | Added Sezam4Mam (concurrent side project, Nov 2024 – present) to experience and kept the home page to three entries (NorthGRC, Sezam4Mam, Enverus) so it stays concise; Blue Yonder remains on the detailed experience page |
| 2026-12-30 | Settled footer copyright/license wording (EN & UK, build-time year) and kept root `LICENSE` as plain MIT with the code-vs-content scope note in `README.md` |
| 2026-12-30 | Design phase finished. The Stitch export is saved in `drafts/design/`, with its differences from this plan listed in the `README.md` there |
| 2026-12-30 | pnpm is the package manager. Skeleton built locally |
| 2026-12-30 | Rebase only: no merge commits and no squashing, enforced on GitHub |
| 2026-12-30 | Ukrainian texts and interface labels approved, with a last look before launch. Sezam4Mam comes third, after Enverus, on the home and experience pages |
| 2026-12-30 | Cloudflare connected through Workers Builds, with public preview links and no Cloudflare Access |
| 2026-12-30 | Design build split into five parts (step 6). In the theme switch, choosing the theme the system already uses clears the choice, so the site follows the system again |
| 2026-12-30 | The contact note on the home page has no box around it, following the "no cards" rule in `DESIGN.md` rather than the exported screen |
| 2026-12-30 | The blog stays unreachable until the first post exists. The GitHub link is removed from the site |
| 2026-12-30 | The contact note on the home page has the tinted box from the exported screen after all. This replaces the earlier decision and is the one exception to "no cards" |
| 2026-12-30 | Text uses the full 720 px column instead of the 680 px in `DESIGN.md`, since its lines stay under 80 characters. Only small grey text is narrower, 640 px. A test checks the limit |
| 2026-12-30 | The check for outdated browsers looks for `light-dark()` instead of `@layer`, so browsers that know only part of the modern CSS get `legacy.css` too. `legacy.js` is dropped, because nothing needs it. The column in `legacy.css` is narrower (672 px), since Georgia fits more characters in a line |
| 2026-12-30 | The domain is connected before the first post is written. The blog stays hidden until then |
| 2027-01-01 | No analytics. This replaces the earlier choice of Cloudflare Web Analytics, whose script the Content-Security-Policy blocked anyway |
| 2027-01-01 | Accessibility and performance review done in Chrome. The contact box gets a heading, "Contact" and "Контакти", and text follows the phone's own size setting where browsers support it. Lighthouse calls `robots.txt` invalid only because the Content-Security-Policy stops it from reading the file, so the policy stays as it is |
