# Wyori: developer notes

How the site is built, run and deployed. For what Wyori is, see [README.md](README.md).

**Free online tools that run entirely in the browser.** Live at [wyori.app](https://www.wyori.app).

Cut and convert audio, change speed without the chipmunk effect, boost volume, password-protect PDFs, compress images to an exact size, and everyday calculators. Every tool processes files **on the visitor's own device**: nothing is uploaded, there is no signup and no watermark.

## What's inside

| Area | Tools |
|---|---|
| **Audio** | Cutter/trimmer, speed changer (pitch-preserving), volume booster, pitch changer, bass booster, reverse, ringtone maker, MP3 converter, audio extractor (video → MP3), voice recorder, format pages (WhatsApp `.opus`, WAV, FLAC, OGG → MP3, MP3 → WAV) |
| **PDF** | Merge, split, PDF ↔ image, protect (AES-256), unlock, rotate, delete pages, watermark, page numbers |
| **Image** | Compressor with exact-size targets (10 KB … 5 MB) and presets for exam portals, passport photos and messaging apps |
| **Calculators** | Percentage, discount, EMI/loan, SIP, FD, GST, BMI, age and more |
| **Languages** | Top audio tools in Spanish (`/es`), Indonesian (`/id`) and Hindi (`/hi`) |

## How the tools work

Everything heavy happens client-side, and each engine is loaded only when it is needed:

- **Audio engine** (`src/lib/audioEngine.ts`): decodes with the Web Audio API, then trims, mixes to mono, reverses, time-stretches with **WSOLA** (speed changes keep the original pitch), resamples for pitch shifts, applies gain, bass shelf, fades and a limiter, and finishes with a peak-safety pass so exports never clip. Encodes **real MP3** (LAME via `@breezystack/lamejs`, 128/192/320 kbps) or 16-bit WAV.
- **Audio editor** (`src/components/AudioStudioWorkspace.tsx`): waveform with selection (`WaveSurferTrimmer`), every adjustment visible at once, a 10-second "hear with effects" preview, size estimate, and a centred progress overlay. All UI strings live in `src/lib/studioStrings.ts` so the editor can be translated.
- **PDF password tools** (`src/lib/qpdf.ts`): **qpdf 12.2.0 compiled to WebAssembly**, served from `public/vendor/qpdf-12.2.0` and loaded only when someone protects or unlocks a file. Protect uses AES-256 (V5/R6); unlock really checks the password.
- **Other PDF tools** (`src/lib/pdf-utils.ts`): `pdf-lib`, imported on demand.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
npm run lastmod    # refresh sitemap dates from git (run before committing page changes)
npx next start     # serve the production build
```

Requires Node.js 20+. This project uses **Next.js 16** (App Router). APIs differ from older versions, so check `node_modules/next/dist/docs/` before relying on memory (see `AGENTS.md`).

## Project structure

```
src/
  app/
    page.tsx                 Homepage (tool search, categories, guides, FAQ)
    tools/                   One folder per tool page
    tools/page.tsx           All-tools hub
    es/ id/ hi/              Translated audio tools + language home pages
    blog/                    Guides (content in src/lib/blogPosts.ts)
    og/route.tsx             Per-page social images: /og?p=/tools/...
    og-image.png/route.tsx   Default social image
    llms.txt/route.ts        Plain-text site map for AI crawlers
    sitemap.ts, robots.ts
  components/                Shared UI (audio editor, tool page templates, header, footer…)
  lib/
    toolsCatalog.ts          Single list of every tool: drives homepage, hub, footer, sitemap
    audioEngine.ts           Audio processing + MP3/WAV encoding
    blogPosts.ts             Guides, quick answers, measured results, SVG diagram per guide
    i18n/                    Languages: routes.ts (URLs + hreflang), es.ts, id.ts, hi.ts
public/vendor/pdfjs-6.5.438/  pdf.js build used to render PDF pages (Apache-2.0, see LICENSE there)
public/vendor/qpdf-12.2.0/   qpdf WebAssembly build (wrapper ISC-licensed, see LICENSE there; qpdf itself is Apache-2.0)
scripts/indexnow.mjs         Notify Bing & other IndexNow engines after a deploy
scripts/gen-lastmod.mjs      Write src/lib/lastmod.json: when each page last really changed
```

## Adding things

**A new audio tool.** Create `src/app/tools/<slug>/page.tsx` using the `AudioToolPage` template (see `pitch-changer` for an example), then add it to `AUDIO_TOOLS` in `src/lib/toolsCatalog.ts`. The homepage, hub, footer, related-tool links and sitemap pick it up automatically.

**A new guide.** Add an entry to `src/lib/blogPosts.ts` with `tool` (the tool it explains). Optionally add `answer` (quick answer shown first), `tested` (results you measured) and `art` (an SVG diagram from `GuideArt.tsx`) in `EXTRAS`. Bold lines ending in `?` followed by a paragraph become FAQ structured data automatically.

**A new language.** Add the code to `LANGS`, `LANG_LABEL` and every `slugs` entry in `src/lib/i18n/routes.ts`, create `src/lib/i18n/<code>.ts` (copy `es.ts` and translate), register it in `src/lib/i18n/index.ts`, and add `src/app/<code>/page.tsx` + `src/app/<code>/[tool]/page.tsx` (copy the `es` folder). hreflang tags and sitemap entries follow from `routes.ts`.

## SEO setup

- **One catalog, one sitemap:** `sitemap.ts` lists only real, indexable pages, including every language version with hreflang alternates.
- **Honest dates:** sitemap `<lastmod>` comes from `src/lib/lastmod.json` (git history per page) and guides use their own updated date, so Google can trust it. Run `npm run lastmod` before committing page changes.
- **Share images:** every page has its own 1200×630 image from `/og?p=<path>`; add new fixed pages to `STATIC` in `src/app/og/route.tsx`.
- **Structured data:** WebApplication, FAQPage, BreadcrumbList, Article (with `dateModified`) and ItemList. No self-reported ratings.
- **Redirects** (`next.config.ts`): Vercel's default domain → `www.wyori.app`, and old URLs → their closest live page.
- **Noindexed on purpose:** thin home-loan amount pages and the former link-shortener product pages.
- **Performance:** big libraries (pdf-lib, qpdf, lamejs, wavesurfer) load on demand; tool grids prefetch on hover/touch instead of on scroll.
- **After each deploy:** run `node scripts/indexnow.mjs` to notify Bing (which powers ChatGPT search and Copilot), and submit important new pages in Google Search Console.

## Deploying

Pushes to `master` deploy automatically on Vercel. Enable **Web Analytics** and **Speed Insights** in the Vercel dashboard for traffic and real-user Core Web Vitals.

The old link-shortener backend has been retired. Unknown paths get the site's own 404 page (`src/app/not-found.tsx`). The leftover dashboard, login and signup pages redirect to the homepage.
