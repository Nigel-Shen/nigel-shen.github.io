# Homepage design QA

## Visual truth and implementation

- Source design: `/Users/nigelshen/.codex/generated_images/019f4b42-ff75-7333-b47b-6c65d409af7d/exec-4e4f2f70-e5cd-4429-b41a-d33105e43d57.png`
- Implemented route: `http://127.0.0.1:4321/`
- Desktop capture, light: `/tmp/liquid-home-light-desktop-final2.png`
- Desktop annotation-pass capture: `/tmp/liquid-home-annotations-desktop-final.png`
- Annotated 737 x 863 capture, light: `/tmp/liquid-home-annotations-737-final.png`
- Mobile capture, light: `/tmp/liquid-home-annotations-mobile-final.png`
- Tablet capture, light: `/tmp/liquid-home-light-tablet.png`
- Mobile capture, dark: `/tmp/liquid-home-annotations-mobile-dark-final.png`
- Mobile menu capture: `/tmp/liquid-home-mobile-menu-open.png`
- Glass-lens desktop capture, light: `/tmp/glass-lens-home-light-desktop-smooth.png`
- Glass-lens desktop capture, dark: `/tmp/glass-lens-home-dark-desktop.png`
- Glass-lens mobile capture, light: `/tmp/glass-lens-home-light-mobile-smooth.png`
- Glass-lens mobile capture, dark: `/tmp/glass-lens-home-dark-mobile.png`
- Replacement headshot source: `/Users/nigelshen/Pictures/Photos Library.photoslibrary/resources/derivatives/2/2A2FB543-9688-4FBE-A85B-C73784623910_1_105_c.jpeg`
- Stronger refraction composite, light: `/tmp/glass-lens-new-headshot-light.png`
- Stronger refraction composite, dark: `/tmp/glass-lens-new-headshot-dark.png`

## Viewports and states checked

| Viewport | State | Result |
| --- | --- | --- |
| 1440 x 1024 | Light theme | Passed |
| 1440 x 1024 | Dark theme | Passed |
| 834 x 1194 | Light theme | Passed |
| 737 x 863 | Light theme and annotated hero | Passed |
| 390 x 844 | Light theme | Passed |
| 390 x 844 | Dark theme | Passed |
| 390 x 844 | Mobile menu open and keyboard close | Passed |

## Comparison evidence

- Full desktop comparison: `/tmp/design-qa-desktop-final.png`
- Full mobile comparison: `/tmp/design-qa-mobile-final.png`
- Full mobile annotation comparison: `/tmp/design-qa-annotations-mobile-final.png`
- Focused hero comparison: `/tmp/design-qa-hero-final.png`
- Focused portrait-lens comparison: `/tmp/design-qa-annotations-lens-final.png`
- Focused authored-lens comparison: `/tmp/glass-lens-focused-comparison-smooth.png`
- Focused publication comparison: `/tmp/design-qa-publication-final.png`

The comparisons place the source and implementation in the same image. Because the source is a design board rather than an exact 1440 px or 390 px frame, the judgment normalizes for scale and checks hierarchy, proportions, rhythm, and component character.

## Comparison history

1. Initial responsive pass found a P1 mobile viewport issue: the missing `initial-scale=1` value caused the page to render as a desktop-scaled layout. The document viewport metadata was corrected.
2. Initial accessibility pass found a P1 duplicate heading announcement from the decorative title layer. The semantic heading now contains one readable text node and one `aria-hidden` visual enhancement.
3. First mobile comparison found P2 excess hero height and an oversized portrait. Mobile spacing, title scale, portrait size, and section rhythm were tightened.
4. Second comparison found a P2 portrait silhouette that was too circular. The asymmetric water-lens radius was increased while preserving the original photograph and crop.
5. Post-fix desktop, tablet, mobile, light, dark, and focused component comparisons found no remaining actionable P0, P1, or P2 mismatch.
6. Browser annotation pass found a P1 title-rendering artifact caused by the overlaid decorative copy. The duplicate layer and text stroke were removed, leaving one clean semantic title.
7. Browser annotation pass found a P1 portrait treatment that read as a shaped crop instead of water glass. The clear rim was widened, the light/dark refraction edge and inset specular highlights were strengthened, and the mobile lens was scaled closer to the selected reference. The post-fix evidence is `/tmp/design-qa-annotations-lens-final.png`.
8. Browser annotation pass found a P2 redundant Explore publications action immediately before the publication section. The action was removed while the Publications destination remains available in navigation.
9. The final 390 x 844 light/dark captures, 737 x 863 capture, focused lens comparison, single-heading DOM check, zero-publication-CTA DOM check, and zero-overflow check found no remaining actionable P0, P1, or P2 issue.
10. The CSS-only portrait frame was replaced with a 1440 x 1333 authored aperture mask, a matching transparent rim, and a narrow photo-derived refraction band. Desktop, tablet, and mobile measurements all retain the 1.0803 aspect ratio with zero horizontal overflow.
11. The first authored refraction pass exposed the inner band edge and several highlight endpoints. The final pass uses a two-stage feathered band, softer localized specular strokes, and lower displacement, removing the visible transitions while retaining subtle boundary deflection.
12. The portrait source was replaced at the user's request with the 1024 x 768 cat-cafe headshot. The boundary treatment was then strengthened with a wider two-stage feather, a 2.4% displaced copy, 1.1px local blur, and moderately stronger blue/cyan and red/amber diffraction. Browser inspection confirms the new source dimensions, loaded WebP rim, active refraction mask, fixed 1.0803 lens ratio, and zero horizontal overflow.

## Fidelity review

- Typography: platform system sans, regular and semibold weights, and restrained display sizing match the selected minimalist direction.
- Spacing: the desktop content stays within a narrow centered column with generous whitespace; mobile sections remain compact without crowding.
- Color: warm white, ink navy, solid navy, and desaturated steel blue follow the approved palette. Dark mode preserves the same hierarchy.
- Glass treatment: the portrait now uses a deliberately simple circular frame. The ring reuses the navbar's translucent background, border, edge shadows, and `18px` backdrop blur. A blurred duplicate of the real photograph is exposed only inside the ring, so the frame reflects and diffuses image light without frosting the enclosed portrait.
- Image quality: the user-selected 1024 x 768 headshot remains sharp in the central circular aperture with no stretching or generated substitute imagery. Only the separate decorative reflection layer is blurred.
- Copy and data: the concise research statement, selected JCP publication, collaborators, status, news, and positions are source-backed. The incomplete citation is rendered as non-clickable text.

## Interaction and accessibility checks

- Desktop and mobile navigation links work, including the News and Experience anchors.
- View CV reaches its existing route; Publications remains available from the shared navigation without a redundant hero action.
- GitHub and Scholar links are present in the shared navigation.
- The theme toggle works and stays synchronized across navigation states.
- The mobile menu closes on Escape, outside click, and link activation; Escape returns focus to the menu button.
- Focus rings, semantic landmarks, heading order, contrast, and control sizes remain usable.
- No horizontal overflow was found at the tested viewports.
- The homepage exposes one semantic H1 and no Explore publications hero CTA after the annotation pass.
- Browser console errors and warnings: none.
- The production build still emits 14 routes, and the homepage does not load the detached `HeroField` client bundle.

## Remaining follow-up

- P3: the exact strength of the reflected ring varies slightly with browser compositing. Reduced-transparency mode lowers the reflected layer and removes backdrop filtering while keeping the portrait usable.

## Supplied SVG liquid-glass comparison

### Evidence

- Previous raster mask/rim baseline at `390 x 844`, light: `/tmp/liquid-glass-baseline-mobile.png`
- Supplied SVG filter, original settings at `390 x 844`, light: `/tmp/liquid-glass-supplied-mobile-pass1.png`
- Supplied SVG filter, tuned settings at `390 x 844`, light: `/tmp/liquid-glass-supplied-mobile-final.png`
- Supplied SVG filter, tuned settings at `390 x 844`, dark: `/tmp/liquid-glass-supplied-mobile-dark.png`
- Baseline and supplied full-view comparison: `/tmp/liquid-glass-comparison-mobile.png`
- Baseline and supplied focused comparison: `/tmp/liquid-glass-comparison-portrait.png`
- Sketch, baseline, and supplied focused comparison: `/tmp/liquid-glass-comparison-three-way.png`

The current `public/profile.jpg` is a user-owned replacement portrait and differs from the person/crop shown in the original sketch. This comparison therefore evaluates lens shape, edge material, sharpness, scale, and responsive behavior rather than subject identity.

### Comparison history

1. The supplied defaults (`distortion=22`, `blur=4`, `chroma=2.5`) produced a P1 image-quality regression: the entire photograph became visibly soft. The first result is recorded in `/tmp/liquid-glass-supplied-mobile-pass1.png`.
2. The homepage parameters were reduced to `distortion=2`, `blur=0.75`, and `chroma=2`. This restored most facial detail while retaining a small displacement effect. The post-fix capture is `/tmp/liquid-glass-supplied-mobile-final.png`.
3. The original inset `box-shadow` treatment did not follow the clip-path contour, so it failed to form the intended diffraction rim. Explicit white and chromatic strokes using the supplied path were added. They are visible in dark mode but remain much weaker than the raster rim on the light target.
4. The final three-way comparison shows that the supplied path reads as a rounded oval, while the raster alpha mask remains closer to the sketch's asymmetric water-drop silhouette.

### Findings

- [P1] The SVG displacement still softens the full photograph. Even at `distortion=2`, the browser rasterizes and resamples the complete image through the filter. The previous raster implementation keeps the central portrait sharper by confining refraction to a narrow mask band.
- [P1] The SVG rim is not strong enough on the strict light target. Inset shadows belong to the square element box rather than the clip-path boundary; the added contour strokes help but do not reproduce the variable-width transparent rim from the sketch.
- [P2] The supplied path is more circular than both the sketch and the previous authored alpha mask. It loses the sketch's wider, uneven lobes.
- [P2] The SVG version is square and displays more source image area, which changes the portrait scale and pushes the introduction slightly lower on mobile.

### Relative strengths

- The supplied SVG version is self-contained, parameterized, responsive, and does not require multiple exported rim files.
- It provides genuine whole-image displacement and a reusable component API.
- The previous raster mask/rim version preserves image sharpness, produces the clearer glass edge, and matches the selected silhouette more closely.
- Both versions preserve one accessible portrait alternative and produced no browser console errors at the tested mobile states.

### Recommendation

Do not adopt the supplied SVG version as the final homepage treatment in its current form. Retain it as an experiment, or combine its displacement filter with the previous raster mask/rim so displacement is limited to the narrow edge band while the authored overlay supplies the actual glass contour.

iteration result: blocked

## Circular navbar-texture revision

### Evidence

- Rejected SVG-filter version at `390 x 844`, light: `/tmp/liquid-glass-supplied-mobile-final.png`
- Final circular reflected-light version at `390 x 844`, light: `/tmp/circular-glass-reflection-light-final.png`
- Final circular reflected-light version at `390 x 844`, dark: `/tmp/circular-glass-reflection-current.png`
- Full-view before/after comparison: `/tmp/circular-glass-comparison-mobile.png`
- Focused portrait comparison: `/tmp/circular-glass-comparison-portrait.png`

### Comparison history

1. The SVG displacement experiment remained a P1 image-quality mismatch because it softened the complete photograph and produced a weak contour.
2. The first circular pass removed SVG displacement and used a navbar-like transparent ring. It passed geometry and sharpness checks, but a full-aperture frosted veil incorrectly blurred the photograph.
3. The veil was removed. The final pass keeps one unfiltered central image and places a separate `7px` blurred duplicate underneath it. Only the narrow exposed ring shows the diffused image colors.
4. The frame now uses the navbar's `rgba(255,255,255,0.055)` light surface, `rgba(8,13,20,0.08)` dark surface, matching border strengths, matching sub-pixel edge shadows, and `blur(18px) saturate(104%)` backdrop treatment.

### Final findings

- No actionable P0, P1, or P2 mismatch remains for the user's simplified circular-frame direction.
- Typography, page copy, publication content, navigation, and overall homepage spacing remain unchanged by this revision.
- The circular frame is `324 x 324` at the tested mobile viewport with zero horizontal overflow.
- The central portrait remains sharp; computed filtering is limited to color correction, while the separate reflection layer receives the blur.
- Light and dark states retain the same hierarchy and one accessible portrait description.
- Browser console errors and warnings: none.

final result: passed

---

# Research page design QA — Option 1

## Visual truth and implementation

- Selected source: `design-assets/research/option-1-reference.png`
- Implemented route: `http://localhost:4321/research/`
- Final desktop capture: `design-assets/research/implementation-1440-final.png`
- Full same-viewport comparison: `design-assets/research/comparison-final.png`
- Focused hero/theme comparison: `design-assets/research/comparison-hero-final.png`
- Generated decorative asset: `public/assets/research/research-hero-field.png`

The source and implementation were normalized to the same `1440 × 1024` frame and placed together in both comparison images. The generated lens is treated as a decorative editorial field; every project row retains its authentic simulation snapshot.

## Viewports and states checked

| Viewport | State | Result |
| --- | --- | --- |
| 1440 × 1024 | Light theme, source comparison | Passed |
| 1440 × 1024 | Dark theme | Passed |
| 1024 × 1024 | Stacked tablet hero | Passed |
| 768 × 1024 | Compact tablet and mobile navbar | Passed |
| 390 × 844 | Mobile hero, theme rail, and navigation menu | Passed |

## Comparison history

1. The first desktop comparison found a P1 hierarchy mismatch: the headline wrapped to three lines and made the hero materially taller than the selected option. The grid, display size, and controlled two-line title treatment were refined.
2. The second comparison exposed a P1 title overflow caused by the initial no-wrap treatment. The desktop type scale and tablet stacking breakpoint were adjusted; the final title fits cleanly with no collision or clipping.
3. The first mobile capture found a P2 oversized five-line title that delayed the lens and research themes. The mobile type scale was tightened, producing a compact three-line title and keeping the 280px lens and first theme links in the initial flow.
4. The final full-view and focused comparisons found no remaining actionable P0, P1, or P2 mismatch. The implementation intentionally uses a real wavelet simulation image in the first project row instead of the mockup's decorative mesh.

## Fidelity review

- Typography: the homepage system stack, semibold display weight, uppercase tracking, and restrained editorial copy hierarchy are preserved.
- Layout: the two-column desktop hero, circular lens, three equal theme anchors, and period/copy/image project rows match the selected composition. Tablet and mobile collapse without horizontal overflow.
- Color: existing semantic canvas, ink, muted text, border, accent, focus, and dark-mode tokens are reused.
- Glass: the new research lens reuses the homepage liquid-glass root, dome geometry, refraction, chromatic aberration, resize behavior, and reduced-transparency fallback without changing the homepage.
- Imagery: the hero field is text-free and decorative. The three data-driven project rows use their existing real simulation images and existing detail routes.
- Copy: the selected eyebrow, headline, supporting statement, theme labels, project titles, periods, summaries, and methods render correctly from the existing research collection.

## Interaction and accessibility checks

- All three theme anchors update the hash and scroll to the intended project row with fixed-navbar clearance; the DG row landed at 192px from the viewport top during the desktop test.
- The Wavelet-Based Adaptive IIM CTA reached `/research/wavelet-adaptive-iim`; DOM inspection confirmed the other two preserved routes.
- The mobile navigation opened successfully and exposed the existing navigation links and close control.
- The desktop theme toggle switched the complete page to dark mode and back; hierarchy and image treatment remained legible.
- Semantic inspection confirmed the skip link, primary navigation, one H1, research-area navigation, selected-work region, three articles, method lists, descriptive project-image alternatives, and footer landmarks.
- Existing `:focus-visible` tokens remain on theme links, buttons, navigation, and glass CTAs. Programmatic key dispatch is restricted by the in-app browser, so focus behavior was also verified from the shared component styles and rendered semantics.
- Reduced-motion and reduced-transparency media paths were inspected: scrolling becomes immediate, reveals stop animating, the optical layer is removed, and a bordered circular image remains. The in-app browser does not expose live media-preference emulation.
- Horizontal overflow: none at 1440, 1024, 768, or 390px (the 1px mobile difference is scrollbar rounding).
- Browser console errors and warnings: none.
- Astro production build: passed; 13 pages generated, including all three research detail routes.

final result: passed
