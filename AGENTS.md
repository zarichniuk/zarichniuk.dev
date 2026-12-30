# zarichniuk.dev: instructions for coding agents

Personal website of Mykola Zarichniuk: bio, experience and a small blog, in English and Ukrainian. Built with Astro and TypeScript, hosted on Cloudflare.

These rules apply to every agent, including Claude Code and Antigravity. Read `plan.md` before starting work: it holds the decisions, the approach and the next steps. When a decision changes, update `plan.md` in the same change.

## Packages

- Use pnpm, never npm or Yarn. `pnpm check` runs everything CI runs.
- Never add a package without Mykola's confirmation. This covers runtime and development packages. The confirmed list is in `plan.md`, section 5.
- When suggesting a package, say what it does, what it depends on, and whether its code reaches visitors.
- Strictly review everything that ends up in the built bundle. `normalize.css` is the only package approved to be there.

## Styling and browsers

- Write our own CSS on top of `normalize.css`. No Tailwind or similar.
- Build with current web platform features and follow the Modern Web Guidance skill for HTML, CSS and browser scripts.
- Browser support: features that are Baseline Widely available need no fallback. Newer ones need a graceful fallback.
- Outdated browsers, including Internet Explorer 11, get separate `legacy.css` and `legacy.js` files, as described in `plan.md`. Never hold back the modern version for them.
- Mykola tests old browsers himself. Don't add automated tests for them.
- Accessibility target: WCAG 2.2 AAA.

## Content

- The bio, experience and interface always exist in both languages. Blog posts may exist in one.
- Mykola approves all Ukrainian text before it is published.
- Describe jobs by role and general duties. Never publish client names or internal employer metrics.
- The only public contacts are `mykola@zarichniuk.dev` and LinkedIn. Never publish a phone number or another email, and don't link to GitHub from the site.

## Git

- The repository is public. Never commit the CV, anything in `drafts/`, or secrets.
- Work on a branch and open a pull request.
- Rebase only: never create a merge commit, and never squash. Update a branch with `git rebase origin/main`, and finish a pull request with "Rebase and merge" (`gh pr merge --rebase`). GitHub refuses anything else.
- In a new clone, run `git config pull.rebase true` and `git config merge.ff only`.
- Commit as `Mykola Zarichniuk <mykola@zarichniuk.dev>`. Use the GitHub account `zarichniuk`, and check which account is active before using `gh`.

## Skills

- Shared skills live in `.agents/skills/`. `.claude/skills/` holds only links to them, so edit or add skills in `.agents/skills/` and link them.
- `grill-me` starts an interview about a plan or decision by running `grilling`.
- Modern Web Guidance is installed as a plugin in each tool, not in this repository's skills folder.
