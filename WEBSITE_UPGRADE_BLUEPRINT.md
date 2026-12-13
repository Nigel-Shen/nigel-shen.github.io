# Academic Website Upgrade Blueprint

This blueprint records a staged plan for upgrading Nigel Shen's personal academic website. It is meant to be practical across multiple work sessions: each phase can become its own implementation conversation, while still fitting into a coherent design direction.

## 1. Current Snapshot

The site is an Astro + Tailwind static website with:

- A cinematic home page using an animated `FlowField` background.
- A research page centered on scroll-driven simulation frame sequences through `ScrollProject`.
- A personal/blog hub with photography, music, and technical writing sections.
- Light/dark mode support through a custom theme toggle.
- Existing project visual assets under `public/projects/`.
- Math and code support through `remark-math`, `rehype-katex`, Shiki, and Tailwind typography.

The strongest current idea is already present: the research page treats numerical simulations as visual, interactive objects rather than static publication entries. The upgrade should preserve that direction and make the rest of the site feel equally intentional.

## 2. Main Goals

1. Make the site feel like a polished academic portfolio rather than an Astro starter project.
2. Present research clearly to three audiences: faculty/researchers, collaborators, and technically curious visitors.
3. Preserve the interactive visual identity, but make it more restrained, performant, and accessible.
4. Turn placeholder pages and links into complete, trustworthy academic content.
5. Create a maintainable content model so papers, projects, posts, news, talks, and honors are easy to update.

## 3. Design Direction

The site should feel:

- Scholarly, precise, and computational.
- Visual, but not decorative for its own sake.
- Calm enough for reading papers and CV material.
- Interactive where interaction explains research, not where it merely adds motion.

Recommended visual language:

- Keep the simulation-frame research interactions as the signature feature.
- Move away from very large rounded cards everywhere; use cards only for repeated items and framed tools.
- Use a tighter academic layout rhythm: clearer section hierarchy, more whitespace around prose, and denser information where users need to scan.
- Use a palette based on neutral paper-like backgrounds, slate text, and a few accent colors tied to research themes.
- Prefer lucid scientific visuals, diagrams, simulation thumbnails, and real project images over generic gradients or stock images.
- Replace hand-written SVG icons and emoji UI markers with a consistent icon set, likely `lucide-astro` or inline Astro-compatible Lucide icons.

## 4. Information Architecture

Proposed top-level navigation:

- `Home`
- `Research`
- `Publications`
- `Teaching`
- `Writing`
- `CV`
- `About`

Optional secondary links:

- GitHub
- Google Scholar
- Email
- MIT profile or lab page

Current route gaps:

- `Navbar.astro` links to `/cv`, but no CV page currently exists.
- `/blog/movies` is linked from the blog hub, but no movies page currently exists.
- Research project links currently use `"#"` placeholders.
- The README is still the default Astro starter text.

## 5. Content Model

The biggest maintainability upgrade is to move repeatable content into structured data instead of hard-coding it in pages.

Suggested content/data files:

- `src/content/research/`: one entry per research project.
- `src/content/publications/`: one entry per paper/preprint.
- `src/content/talks/`: talks, posters, seminars, and conference presentations.
- `src/content/news/`: short dated updates.
- `src/content/writing/`: technical posts.
- `src/data/profile.ts`: contact links, appointments, education, honors, skills.

Each research project should include:

- Title
- Short subtitle
- Time period
- Collaborators/advisors
- One-sentence public summary
- Technical abstract
- Methods/tags
- Representative figure or animation frames
- Paper link
- Code link
- Slides/poster link if available
- BibTeX citation if published
- Status: ongoing, submitted, accepted, published

Each publication should include:

- Full citation
- Author order
- Venue or status
- Year
- DOI/arXiv link
- PDF link
- Code link
- Project relationship
- BibTeX
- Selected flag for home/research highlights

## 6. Page-by-Page Plan

### Home

Purpose: Give a strong first impression, explain who Nigel is, and guide visitors to research/publications quickly.

Upgrade ideas:

- Keep the interactive flow-field concept, but refine it into a quieter first-viewport scientific scene.
- Add a concise academic identity block: name, role, department, institution, advisor/lab, core research sentence.
- Add primary actions: `Research`, `Publications`, `CV`.
- Add a compact news strip with two to four recent updates.
- Add a selected research preview using real project frames.
- Keep the about/timeline material, but reduce large card density and make it scan better.
- Add small contact/social links above the fold or in the persistent nav.

Implementation notes:

- Audit `FlowField.astro` for reduced-motion support and mobile performance.
- Make the home hero height leave a hint of the next section on common desktop and mobile viewports.
- Avoid relying on gradient text as the only visual identity.

### Research

Purpose: Let visitors understand the research program and inspect major projects.

Upgrade ideas:

- Start with a clearer research thesis: numerical methods for PDEs on complex geometries, with fluid/plasma applications.
- Add a project filter or segmented control by topic: `Immersed methods`, `DG/cut cells`, `Spectral/kinetic`, `Software`.
- Keep `ScrollProject`, but make each project more publication-like and less like a software demo window.
- Add a project detail page for each major project.
- Add explicit methods, outcomes, collaborators, papers, and code status.
- Add graceful fallback layouts for mobile and reduced motion.

Implementation notes:

- Fix typo in `research.astro`: `dark:text-bl.ue-400`.
- Replace placeholder `links={{ code: "#", paper: "#" }}` with real links or disabled/unavailable states.
- Consider generating project sections from `src/content/research/`.
- Improve `ScrollProject.astro` canvas scaling: reset transform before scaling, debounce resize, and avoid reloading duplicate light/dark image arrays when assets are identical.
- Add an on-screen frame/progress indicator only if it clarifies what the scroll animation represents.

### Publications

Purpose: Provide a credible academic record with clean citation access.

Upgrade ideas:

- Create `/publications`.
- Group publications by status or year.
- Include badges for `preprint`, `journal`, `conference`, `in preparation`, and `selected`.
- Add quick actions: PDF, arXiv/DOI, code, project, BibTeX.
- Add copyable BibTeX blocks or a small expandable citation panel.
- Consider adding a `Selected Publications` subset to the home page.

Implementation notes:

- Use content collections so publication data is not duplicated.
- Add schema/metadata where useful for search engines.

### CV

Purpose: Offer a complete academic CV while keeping the page readable.

Upgrade ideas:

- Create `/cv`.
- Provide a clean HTML CV plus a downloadable PDF.
- Include sections for education, research appointments, publications, talks, teaching, awards, service, and skills.
- Add a last-updated date.

Implementation notes:

- Store the PDF under `public/`.
- Make the nav link valid only once the route exists, or hide it until implemented.

### Writing

Purpose: Separate technical posts from personal collections and give writing a credible home.

Upgrade ideas:

- Rename `/blog/tech` or expose it as `/writing`.
- Keep mathematical typography and code highlighting.
- Add tags for Julia, numerical PDEs, research notes, software, and visualization.
- Add a better post index with search/filter later.
- Convert `Astro.glob` to `import.meta.glob`.

Implementation notes:

- The sample post currently demonstrates math and Julia nicely, but should either become a real post or be marked as a draft.
- Add comments and documentation in Julia snippets so readers can understand the code.

### Personal / Blog Hub

Purpose: Keep personality, but prevent personal content from weakening the academic signal.

Upgrade ideas:

- Decide whether photography/music/cinema are public-facing parts of the academic site or secondary easter-egg pages.
- Replace remote placeholder Unsplash images with personal photography if the gallery remains.
- Avoid linking to nonexistent `/blog/movies` until it exists.
- Make personal pages visually quieter than the research pages.

Implementation notes:

- Remote album-cover and image URLs may create performance, copyright, and availability issues.
- Add explicit image dimensions or aspect ratios to reduce layout shift.

### About

Purpose: Give a warm, human biography without forcing all biographical content onto the home page.

Upgrade ideas:

- Create `/about` or turn the home "About Me" section into a concise preview.
- Include research interests, background, advisor/lab, education, and selected non-research interests.
- Keep tone professional and personal, not sales-like.

## 7. Component Refactor Plan

High-priority components:

- `BaseLayout.astro`: Add metadata, canonical URLs, Open Graph/Twitter cards, and skip link.
- `Navbar.astro`: Add active route states, fix missing routes, improve mobile layout, and simplify reveal behavior.
- `Footer.astro`: Remove "Built with Gemini" from public footer unless intentionally desired; add complete academic links.
- `BentoGrid.astro`: Split into smaller components: profile card, timeline, news, honors, toolbox.
- `ScrollProject.astro`: Improve performance, accessibility, and data-driven project rendering.
- `ThemeToggle.astro`: Check hydration behavior, `prefers-color-scheme`, and persistence.
- `FlowField.astro`: Add reduced-motion support and resize/performance safeguards.

New components to consider:

- `PublicationList.astro`
- `PublicationCard.astro`
- `ResearchProjectCard.astro`
- `ResearchProjectStory.astro`
- `NewsList.astro`
- `TalkList.astro`
- `CitationPanel.astro`
- `ExternalLink.astro`
- `PageHeader.astro`
- `SectionHeading.astro`

## 8. Interaction Plan

Keep interactions that reveal meaning:

- Scroll-linked simulation frames for research projects.
- Theme toggle.
- Project filters.
- Expandable BibTeX/citation panels.
- Lightbox for research figures or photography.
- Optional small visual annotations on simulation frames.

Avoid interactions that add friction:

- Excessive hover-only content.
- Large motion on every card.
- Critical information hidden behind animation.
- Long full-screen sections for every page.

Accessibility requirements:

- Respect `prefers-reduced-motion`.
- Ensure keyboard access for toggles, filters, lightboxes, and citation panels.
- Maintain sufficient contrast in light and dark modes.
- Add meaningful alt text for profile, research, and gallery images.
- Avoid relying on color alone for project categories or publication status.

## 9. Performance Plan

Current risks:

- Research pages preload many PNG frames.
- Remote images from Unsplash/Wikipedia can be slow or unstable.
- Canvas code runs continuously on the home page.
- Large rounded translucent cards and blur effects can become expensive on mobile.

Upgrade ideas:

- Use responsive image sizes and Astro image optimization where practical.
- Lazy-load heavy research frame sequences only when near viewport.
- Consider poster images plus opt-in animation for mobile.
- Add `prefers-reduced-motion` fallback for `FlowField` and scroll animations.
- Convert repeated PNG sequences to optimized video or AVIF/WebP sequences if quality allows.
- Add explicit dimensions/aspect ratios for images.
- Run Lighthouse after major visual changes.

## 10. SEO and Academic Discoverability

Add:

- Descriptive page titles and meta descriptions.
- Open Graph preview image.
- Structured data for `Person`, `ScholarlyArticle`, and possibly `Dataset`/`SoftwareSourceCode`.
- Sitemap and robots configuration if not already generated.
- Canonical URLs once the deployment domain is known.
- Better favicon and social preview image.
- Alt text and captions for research figures.

## 11. Technical Debt and Cleanup

Immediate cleanup candidates:

- Replace default `README.md` with project-specific documentation.
- Remove unused starter assets if they are not referenced.
- Decide whether `src/pages/example.py` belongs in the Astro pages directory.
- Fix nonexistent nav/routes: `/cv`, `/blog/movies`.
- Replace placeholder project links.
- Convert deprecated `Astro.glob` usage.
- Define explicit content collections in `src/content.config.ts`.
- Review `astro.config.mjs`; Tailwind typography should usually live in `tailwind.config.mjs`, not as an Astro `plugins` entry.
- Remove `.DS_Store` files from tracked/public assets if they are present in git.

## 12. Suggested Multi-Session Roadmap

### Phase 0: Audit and Stabilize

Deliverables:

- Project-specific README.
- Fixed broken links and missing routes.
- Deprecated `Astro.glob` replaced.
- Content collection config added.
- Build warnings reduced.
- Basic metadata added to `BaseLayout`.

Why first: This gives the site a stable base before visual redesign.

### Phase 1: Content Architecture

Deliverables:

- Research, publications, news, talks, and profile data moved into structured files.
- Research page generated from project data.
- Publications page created.
- CV page created.

Why second: A good design needs clean content inputs.

### Phase 2: Visual System

Deliverables:

- Shared layout primitives: page header, section heading, link buttons, cards, tags.
- Refined color, spacing, typography, border radius, and dark mode.
- Consistent icon system.
- Home page redesigned around identity, selected research, news, and contact.

Why third: Once content is structured, the design can become consistent without copy-paste.

### Phase 3: Research Interactions

Deliverables:

- Optimized `ScrollProject`.
- Mobile and reduced-motion fallbacks.
- Optional project filters.
- Project detail pages with figures, publications, links, and citations.

Why fourth: This is the signature feature and deserves a focused pass.

### Phase 4: Writing and Personal Pages

Deliverables:

- Technical writing index polished.
- Real posts added or sample posts converted to drafts.
- Photography/music/cinema strategy decided.
- Placeholder remote media replaced or removed.

Why fifth: These pages can add personality after the academic core is solid.

### Phase 5: Launch Polish

Deliverables:

- SEO metadata and social previews.
- Accessibility pass.
- Lighthouse pass.
- Mobile visual QA.
- Deployment notes.
- Final content proofreading.

Why last: Launch polish is most useful after layout and content settle.

## 13. First Implementation Batch Recommendation

For the next focused work session, start with Phase 0.

Recommended tasks:

1. Replace the starter README with real project documentation.
2. Add `src/content.config.ts` for content collections.
3. Convert `src/pages/blog/tech/index.astro` from `Astro.glob` to `import.meta.glob`.
4. Add a minimal `/cv` placeholder page or remove the nav link until the page is ready.
5. Remove or disable the `/blog/movies` card until the page exists.
6. Fix the `dark:text-bl.ue-400` typo in `src/pages/research.astro`.
7. Replace `"#"` project links with real links, `aria-disabled` unavailable states, or a consistent "coming soon" treatment.
8. Add title/meta description support in `BaseLayout.astro`.
9. Run `npm run build` and record remaining warnings.

This batch is small enough to finish in one conversation and will make every later design pass easier.

## 14. Open Decisions

Before the larger redesign, decide:

- What is the deployment domain?
- Should the site prioritize an academic CV/publications audience, or a broader personal portfolio audience?
- Should personal blog pages be prominent in the nav or secondary?
- Which papers/projects are public and ready to link?
- Is there a current CV PDF to include?
- Should research project pages include unpublished details, or only public summaries?
- Do you want a minimalist academic style, a computational-art style, or a hybrid?

## 15. Success Criteria

The upgraded site should:

- Make Nigel's research identity clear within five seconds.
- Let a faculty visitor find publications, CV, and contact information immediately.
- Let a technical visitor understand the major project themes without reading a full paper.
- Feel visually distinctive because of real simulation/research material, not generic decoration.
- Build cleanly without warnings that indicate deprecated APIs or missing content models.
- Work well on mobile and with reduced motion.
- Be easy to update when new papers, talks, or news items appear.
