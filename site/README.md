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

## GitHub Pages

The workflow in `.github/workflows/pages.yml` builds `site/` and deploys `site/dist`.

In GitHub repository settings, set Pages source to `GitHub Actions`.
