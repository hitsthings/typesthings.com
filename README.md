# typesthings.com

Source for [typesthings.com](https://typesthings.com), Adam Ahmed's personal site: projects and writing.

Built with [Astro](https://astro.build) and served as static assets from a [Cloudflare Worker](https://developers.cloudflare.com/workers/static-assets/).

## Development

Requires Node 22+ (see `.nvmrc`).

```sh
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # type-check with astro check, then build to dist/
npm run preview   # build, then serve dist/ locally through Wrangler
```

`npm run preview` runs `wrangler dev`, which needs the `workerd` binary. If npm skipped its install script, run `npm install-scripts approve workerd` first.

## Content

| What | Where |
| --- | --- |
| Posts | `src/content/posts/*.md` |
| Projects | `src/content/projects/*.md` |
| Site name, bio, links and nav | `src/site.ts` |
| Images and other static files | `public/` |

Frontmatter for both collections is validated against the schemas in `src/content.config.ts`, so the build fails on a missing or mistyped field.

### Posts

A post's file name is its URL: `src/content/posts/Boolean-Trap.md` is served at `/posts/Boolean-Trap/`. Don't rename existing posts, or old links will break.

```yaml
---
title: Escaping the Boolean Trap in JS
date: 2013-01-20
description: Optional summary for search results and link previews
tags: [API, JS tips]
draft: true # optional; drafts and future-dated posts aren't published
---
```

Posts more than five years old show a "From the archive" note.

### Projects

```yaml
---
title: Released
summary: One or two sentences shown on project cards.
url: https://released.so
role: Co-founder & CTO
period: 2022 – present
stack: [TypeScript, React]
kind: work # work | volunteer | open-source
featured: true # show on the home page
order: 1 # lower numbers sort first
---
```

A project with Markdown below its frontmatter gets its own case-study page at `/projects/<file-name>/`. Without a body, its card links to `url`.

## Deployment

Deploys run from GitHub Actions using [`cloudflare/wrangler-action`](https://github.com/cloudflare/wrangler-action):

- **Production** (`.github/workflows/production.yml`): every push to `main` runs `wrangler deploy` to https://typesthings.com.
- **Preview** (`.github/workflows/preview.yml`): every pull request gets a [Workers Preview](https://developers.cloudflare.com/workers/previews/) deployment, linked from the PR. Previews don't affect the live site.

Both need a `CLOUDFLARE_API_TOKEN` repository secret (Workers edit permissions) and a `CLOUDFLARE_ACCOUNT_ID` repository variable.

Worker settings live in `wrangler.jsonc`. Only `typesthings.com` is attached to the Worker; `www.typesthings.com` is redirected to it by a Cloudflare Redirect Rule.

To deploy by hand: `npx wrangler login`, then `npm run deploy`.
