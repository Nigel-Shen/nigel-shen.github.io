# Nigel Shen Academic Website

Astro + Tailwind static site for Nigel Shen's personal academic portfolio. The site presents research projects, writing, publications, CV material, and selected personal pages.

## Stack

- Astro 5 for static site generation
- Tailwind CSS for styling
- Markdown with math and code highlighting through `remark-math`, `rehype-katex`, and Shiki
- Structured content collections for research, news, writing, publications, and talks

## Development

Install dependencies once:

```sh
npm install
```

Start the local development server:

```sh
npm run dev
```

Build the production site:

```sh
npm run build
```

Preview a production build:

```sh
npm run preview
```

## Content Editing

Shared profile, timeline, honors, links, skills, and CV settings live in `src/data/profile.ts`.

Structured content lives in `src/content/`:

- `research/`: one JSON entry per research project
- `news/`: short dated updates for homepage and academic pages
- `writing/`: writing index metadata
- `publications/`: one JSON entry per journal article or preprint
- `talks/`: future talk, poster, or seminar entries

Research entries include the simulation frame settings used by `ScrollProject.astro`. Leave unavailable project links as `null`; components render them as disabled states instead of broken placeholder links.

The current CV page is PDF-centered and ready for `public/cv.pdf`. Until a PDF is added and `profile.cv.pdfPath` is set, the page shows a disabled download state and structured CV summary.

## Deployment Notes

The site builds to `dist/`. Set the production domain in `astro.config.mjs` later if canonical URLs and generated sitemap support are added. Run `npm run build` before deployment and check for content collection or route warnings.
