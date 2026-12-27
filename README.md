# uwhpc.com

The website of [UW High Performance Computing](https://uwhpc.com), a student design team at the University of Waterloo.

## Run it

You need [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

Then open http://localhost:3000. Before pushing, run `bun run lint` and `bun run build`.

## Edit it

Most changes only touch `src/lib/site.ts`, which holds the projects, team, sponsors and links. The pages, search metadata, sitemap and `llms.txt` all read from it.

- **Add a sponsor:** put a light, single-colour logo with a transparent background in `public/sponsors`, then add an entry to `SPONSORS`. The tier sets its size and order.
- **Add a team member:** add an entry to `TEAM`.
- **Publish a project's code:** set `href` on the project and a "Source" link appears.

| File | Contents |
| --- | --- |
| `src/app/*/route.ts` | One file per page |
| `src/lib/document.ts` | The shared header, footer and page template |
| `src/lib/styles.ts` | Styles shared by every page |
| `src/lib/figures.ts` | The project visuals |
| `src/lib/schema.ts` | Structured data for search engines |

Pages are plain HTML and CSS, built ahead of time by Next.js route handlers. The only client JavaScript is Vercel Web Analytics, which is added when Vercel builds the site.
