# NorthStar Website

Astro static website for NorthStar, deployed as a GitHub Pages project site at:

https://sanjeevrawal.github.io/Northstar/

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Blog Workflow

Blog posts live in `src/content/blog`.

Use this command to regenerate the initial 30-post seed from the approved NorthStar marketing pack:

```bash
npm run seed:blog
```

Run validation before publishing:

```bash
npm run check
```

The validator checks minimum blog count, required frontmatter, banned marketing claims, ASCII-only source files, and required assets.

## Free Analytics Setup

The site supports consent-first Google Analytics 4, Microsoft Clarity, Google Search Console, and Bing Webmaster Tools.

Add public IDs through environment variables before building:

```bash
PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
PUBLIC_CLARITY_PROJECT_ID=xxxxxxxxxx
PUBLIC_GOOGLE_SITE_VERIFICATION=google-verification-code
PUBLIC_BING_SITE_VERIFICATION=bing-verification-code
```

You can also place the same public IDs in `src/data/analytics.ts`. Analytics scripts only load after the visitor accepts the consent banner. Play Store CTAs, navigation links, blog clicks, external links, RSS/LLMs links, and scroll depth are tracked as events after consent.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` builds `site/` and deploys `site/dist`.

In GitHub repository settings, set Pages source to `GitHub Actions`.
