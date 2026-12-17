# Javier Ojeda — portfolio

Personal portfolio built with [Astro](https://astro.build) (static output), TypeScript and one React island for the profile chat.
Bilingual (`/es/`, `/en/`), dark/light theme, animated hero, pinned-scroll project showcase and a local "Ask my profile" chat.

## Stack and why

| Choice | Reason |
| --- | --- |
| Astro, `output: 'static'` | Content is delivered as real HTML (SEO, social previews, no client-side rendering) and ships almost no JavaScript. |
| One React island (`ChatLog`), mounted by hand | The conversation lives inside the hero ask box. It is the only stateful widget and it loads only on the first question (or when the box is hovered or focused). |
| Vanilla TypeScript modules for interactions | Cursor, tilt, reveal, theme and the showcase are a few KB; a framework would cost more than it gives. |
| Self-hosted Barlow Condensed 800 | 22 KB, preloaded, no third-party font host. |
| `astro:assets` | AVIF/WebP, responsive widths, intrinsic sizes for the four project screenshots. |

## Commands

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm preview    # serve the production build
pnpm test       # vitest (chat engine, knowledge base, showcase and interaction maths)
node scripts/make-brand-assets.mjs   # regenerates og-image.jpg, favicons and apple-touch-icon (needs Edge or Chrome)
```

Set `SITE_URL` to the final public URL before building so that canonical links, `hreflang`, the sitemap and the Open Graph URLs are correct:

```bash
SITE_URL=https://your-domain.example pnpm build
```

Also update the `Sitemap:` line in `public/robots.txt`.

## Project layout

```
src/
  pages/            index.astro (language redirect fallback), [lang]/index.astro (the page)
  layouts/          BaseLayout.astro (head, SEO, theme script, animated background)
  components/
    sections/       nav, hero, metrics, cases, experience, stack, contact, footer
    projects/       pinned-scroll showcase
    chat/           conversation shown inside the hero ask box (React, loaded on the first question)
    seo/            JSON-LD (Person, WebSite)
  data/             copy for each section (typed, es/en)
  chat/             keyword engine and the ES/EN knowledge base (pure TypeScript, tested)
  scripts/          interaction modules (theme, cursor, tilt, reveal, showcase, ask bridge…)
  styles/           global tokens and utilities, interactions.css
  i18n/, lib/       shared strings, locale helpers
public/             CV pdf, favicons, Open Graph image, robots.txt
reference/          the approved design prototype this site was ported from
odd/                task document and module contracts used while building it
```

## Content you may want to edit

- **Texts**: `src/data/sections/*.ts`, `src/data/projects.ts` (each value has `es` and `en`).
- **Chat answers**: `src/chat/kb.es.ts` and `src/chat/kb.en.ts` (same ids in both; run `pnpm test` after editing).
- **Contact links and CV**: `src/i18n/ui.ts` and `public/`.
- **Project screenshots**: `src/assets/projects/*.jpg`.

## Deploy on Netlify

`netlify.toml` already contains the build command, the publish directory, a language-based redirect for `/`, long cache headers for `/_astro/*` and basic security headers.

1. Push the repository to GitHub/GitLab.
2. In Netlify: **Add new site → Import an existing project**, pick the repository. The build settings are read from `netlify.toml`.
3. In **Site configuration → Environment variables** set `SITE_URL` to the public URL (for example `https://javier-ojeda-frontend.netlify.app` or your custom domain).
4. Deploy. Then check `/es/`, `/en/`, `/sitemap-index.xml` and share the URL in a chat app to confirm the preview image.

## Chat: current behaviour and next step

The chat answers from a local keyword engine over the ES/EN knowledge base (no network calls, no API key). The planned next step is a server endpoint that sends the same knowledge base as context to a language model, with per-visitor rate limiting; the client code only needs to swap `findEntry` for a call to that endpoint.

## Quality checks

- Unit tests: `pnpm test`.
- Lighthouse and accessibility checks were run against the production build; see the project notes in `odd/tasks/portfolio-astro.md`.
- `prefers-reduced-motion` disables the letter drop, the custom cursor, the pinned showcase and the count-up animations.
