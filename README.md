# zarichniuk.dev

Personal website of Mykola Zarichniuk: bio, experience and a small blog, in English and Ukrainian. Built with Astro and TypeScript, hosted on Cloudflare.

## Development

Needs Node 24 and pnpm. With [mise](https://mise.jdx.dev), `mise install` sets up both.

```sh
pnpm install
pnpm exec playwright install chromium

pnpm dev      # development server
pnpm build    # static site in dist/
pnpm preview  # serves dist/ the way Cloudflare does
pnpm check    # everything CI runs
```

Texts live in `src/content/`, one Markdown file per language. The build fails when a translation is missing (blog posts are exempt) or when code from an unapproved package would reach visitors.

## License

The source code is under the [MIT License](LICENSE). It does not cover the texts in `src/content/` or any photos: all rights reserved.
