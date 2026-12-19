# osc.toys

The OscGoesBrrr website uses Astro and Starlight. English pages live in
`src/content/docs/` and Japanese pages in `src/content/docs/ja/`.
GitHub Pages serves one shared bilingual `404.html`.

## Development

Install pnpm and run `pnpm install --frozen-lockfile`, then `pnpm start`.
Both languages run on the same server. The language picker saves your choice
in the browser. Clear the site's `locale` entry in local storage to test
automatic language selection again.

- Update both languages together. Keep URLs and heading IDs stable so links
  from the app, support conversations, and the language picker still work.
- Use `## Heading {#section-id}` in Markdown. Escape the opening brace in
  MDX, as in `## Heading \{#section-id}`.
- Use real screenshots in `static/img/` with translated alt text.
- Link to `/download/` for installation instructions. The download buttons use
  the Cloudflare Worker routes under `https://osc.toys/download/`.
- Keep the externally managed Discord link at `https://osc.toys/discord`.

## Production checks

Run `pnpm build` and `python scripts/check-docs.py` from the repository root.
Use `pnpm preview` to test Pagefind search against the built site.
Pull requests run the same build and checks. Pushes to main publish `dist/`
to GitHub Pages.
