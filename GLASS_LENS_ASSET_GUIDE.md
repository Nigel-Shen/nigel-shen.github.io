# Glass-Lens Portrait Asset and Integration Guide

## Purpose

This document specifies how to replace the current CSS-only portrait treatment in `src/components/HomeHero.astro` with a faithful, composited glass-lens asset.

The final portrait must preserve the original photograph at `public/profile.jpg`. The generated design sketch is a visual reference for the lens silhouette and optical treatment, not a replacement source for Nigel's face, body, clothing, or background.

The intended result is:

- an organic water-drop silhouette rather than a rounded rectangle or oval;
- a transparent center and exterior;
- a thin, variable-width glass rim;
- localized white specular highlights;
- subtle red, amber, green, and blue diffraction at the contour;
- no pale-blue fill, broad rainbow, chrome frame, or decorative background;
- consistent alignment at desktop, tablet, and mobile sizes;
- a plain fallback when masking or transparency is unavailable.

## Why the Current CSS Treatment Is Insufficient

The current `.portrait-lens` implementation uses `border-radius`, borders, outlines, shadows, and `backdrop-filter`. These tools can create a polished frame, but they cannot reproduce the design sketch faithfully:

1. `border-radius` is limited to four elliptical corners and cannot define the sketch's three-lobed organic contour.
2. `backdrop-filter` samples the page behind the element. It does not bend or displace pixels from the child photograph.
3. A nearly uniform white page gives transparent CSS glass very little visible material to refract.
4. Uniform borders and shadows create a frame of constant thickness. The sketch uses changing rim thickness, highlights, and colored caustics.
5. Breakpoint-specific aspect ratios distort any independently authored overlay and mask.

The replacement therefore needs an authored alpha mask and a real transparent rim asset that share one coordinate system.

## Asset Contract

### Source material

- Portrait source: `public/profile.jpg`
- Visual reference: the approved desktop/mobile glass-lens sketch
- Current consuming component: `src/components/HomeHero.astro`

Do not rasterize the generated sketch's portrait into the website. It changes the crop and may include generated details that are not present in the original photograph.

### Master coordinate system

Use one transparent master artboard for the mask and rim:

- Width: `1440px`
- Height: `1333px`
- Aspect ratio: approximately `1.08`
- Color space: sRGB
- Bit depth: 8-bit RGBA minimum
- Background: fully transparent
- Export matte: none

Every derived file must use this same aspect ratio. Do not stretch the asset to `1.16` or `1.18` at smaller breakpoints. Responsive changes should alter width only.

If a later comparison proves that desktop and mobile genuinely require different silhouettes, create complete desktop and mobile asset sets. Never combine a desktop mask with a separately distorted mobile rim.

### Required runtime assets

Create the following directory:

```text
public/assets/portrait/
```

Required files:

```text
public/assets/portrait/glass-lens-mask.png
public/assets/portrait/glass-lens-rim-720.webp
public/assets/portrait/glass-lens-rim-1440.webp
public/assets/portrait/glass-lens-rim.png
```

Optional but recommended fallback:

```text
public/assets/portrait/portrait-glass-fallback.webp
```

Keep the editable source outside `public/`, for example:

```text
design-assets/portrait/glass-lens-master.psd
```

Use the native file format of the chosen editor if Photoshop is not used.

## Authoring the Alpha Mask

The mask controls the visible portion of `profile.jpg`. It should describe the inner photographic aperture, not the entire outer rim.

### Step 1: Establish the silhouette

1. Create a `1440 x 1333` transparent document.
2. Place the reference portrait crop from the design sketch on a locked guide layer.
3. Trace the organic outer lens contour. Preserve the sketch's broad upper lobe, softer lower arc, and asymmetric side bulges.
4. Avoid sharp points and local concavities smaller than approximately `24px` at master resolution. These become noisy when downsampled.
5. Check the contour at both `100%` and at a preview width of approximately `324px`.

Do not approximate the silhouette with a CSS border-radius formula. The contour must be authored as a real path or painted selection and exported as pixels.

### Step 2: Define the photographic aperture

1. Duplicate the outer contour.
2. Inset it by a variable `14-28px` at master resolution.
3. Keep the inset narrower where the reference has a sharp highlight and wider where the glass appears optically thicker.
4. Fill the inner aperture with opaque white.
5. Make everything outside the aperture fully transparent.
6. Apply only `1-2px` of feathering at master resolution.

The final `glass-lens-mask.png` must be an RGBA PNG with:

- opaque white inside the photographic aperture;
- transparent pixels outside the aperture;
- a clean antialiased transition at the boundary;
- no gray or colored background;
- no embedded portrait pixels.

Avoid a wide feather. It creates a soft halo around hair, shoulders, and the background.

## Authoring the Transparent Glass Rim

The rim asset must contain only the optical glass treatment. The center and exterior remain transparent.

### Layer structure

Use separate editable layers for:

1. **Base edge** — a low-opacity neutral contour that defines the lens.
2. **Primary specular highlight** — narrow, irregular white highlights along selected portions of the upper and side contours.
3. **Secondary internal reflection** — a softer line just inside the main contour.
4. **Chromatic diffraction** — restrained red, amber, green, and blue offsets at different edge locations.
5. **Contact shadow** — a soft, low-opacity shadow below the lens to separate it from the page.
6. **Optional refracted edge band** — a very narrow band derived from the real photograph if an offline composite is created.

### Optical treatment guidelines

- Keep the entire center transparent. Do not place a white or blue wash over the portrait.
- Keep the exterior transparent. Do not bake the page background into the asset.
- Vary rim thickness. At `1440px` width, the visible glass should generally occupy `6-22px`.
- Use the strongest white highlight on only about `20-30%` of the perimeter.
- Keep the remaining contour quieter so the effect reads as glass rather than a white frame.
- Offset chromatic fringes by approximately `1-4px` at master resolution.
- Keep individual colored fringes below roughly `25%` opacity in ordinary regions.
- Allow a few small highlight peaks to reach `45-65%` opacity.
- Use red/amber primarily on one side and green/blue primarily on the opposite side. Do not repeat a full rainbow around the entire perimeter.
- Keep the contact shadow broad and weak. It should not become a dark glow.
- Do not add global gradients. Smooth localized highlights and optical falloff are acceptable inside the raster asset.

### Light and dark theme behavior

Start with one neutral rim asset that works on both `#F7F7F5` and `#0B1119`. Test continuously on both backgrounds.

Only create separate light and dark rim assets if the shared version cannot preserve hierarchy in both themes. If separate variants become necessary, document the reason and keep their geometry pixel-identical.

## Using Image Generation as an Optical Reference

Image generation can help produce the rim's material quality, but its raw output should not be shipped directly.

Use a prompt similar to:

```text
Create one isolated clear-water glass lens rim matching the attached organic
three-lobed silhouette. Show only the transparent rim and localized optical
highlights. The center must contain no person and no object. Use subtle white
specular reflections and extremely restrained red, amber, green, and blue
diffraction at different parts of the edge. No pale-blue fill, no chrome, no
full rainbow, no text, no icons, and no decorative background. Render on a
uniform neutral background for later alpha extraction. Preserve the exact
1440:1333 composition and leave generous transparent-equivalent space around
the contour.
```

Because generated images do not reliably provide clean transparency:

1. Treat the result as a material and highlight reference.
2. Reconstruct the contour on the master artboard.
3. Remove the generated background manually.
4. Inspect every edge on white, black, and mid-gray backgrounds.
5. Remove matte contamination and dark or light halos.
6. Never include a generated version of Nigel's portrait in the final rim.

## Optional Offline Refraction Pass

A transparent rim alone will not truly bend the photograph. If the sketch still cannot be matched closely enough, create a static refracted edge band offline:

1. Place `public/profile.jpg` under the final mask using the same crop specified in the website.
2. Duplicate the masked photograph.
3. Restrict the duplicate to a narrow `8-20px` band immediately inside the aperture.
4. Apply a small outward displacement following the lens normals.
5. Blur the displaced band by no more than `1-2px` at master resolution.
6. Composite the displaced band below the glass rim and above the normal photograph.
7. Export a complete transparent fallback composite as `portrait-glass-fallback.webp`.

This static fallback is preferable to adding a WebGL shader unless the portrait needs to react continuously to pointer movement. The homepage does not currently need that interaction or performance cost.

## Export Requirements

### Mask

Export:

```text
glass-lens-mask.png       1440 x 1333, lossless RGBA PNG
```

### Rim

Export:

```text
glass-lens-rim-720.webp   720 x 667, transparent WebP
glass-lens-rim-1440.webp  1440 x 1333, transparent WebP
glass-lens-rim.png        1440 x 1333, lossless transparent PNG fallback
```

Use high-quality WebP settings. Do not allow compression to smear the thin colored fringes or create opaque blocks in transparent areas.

Suggested budgets:

- `glass-lens-rim-720.webp`: less than `250KB`
- `glass-lens-rim-1440.webp`: less than `600KB`
- `glass-lens-mask.png`: less than `250KB` after lossless optimization

Quality takes priority over these targets when a smaller file introduces visible contour artifacts.

### Export validation

If ImageMagick is installed, inspect the files with:

```bash
magick identify -format '%f: %wx%h, %[channels]\n' public/assets/portrait/glass-lens-*
```

Expected results:

- correct pixel dimensions;
- alpha-capable channels such as `srgba`;
- no opaque background;
- no unexpected color profile conversion.

Also inspect every exported asset on:

- a checkerboard transparency background;
- `#F7F7F5`;
- `#0B1119`;
- `#808080`.

## Astro Integration

### Replace the current markup

In `src/components/HomeHero.astro`, replace the current `.portrait-lens` wrapper with a layered figure:

```astro
<div class="home-hero__portrait">
  <figure class="portrait-glass">
    <img
      class="portrait-glass__photo"
      src="/profile.jpg"
      alt="Portrait of Nigel Shen"
      width="3534"
      height="2651"
      loading="eager"
      fetchpriority="high"
      decoding="async"
    />

    <picture class="portrait-glass__rim" aria-hidden="true">
      <source
        type="image/webp"
        srcset="
          /assets/portrait/glass-lens-rim-720.webp 720w,
          /assets/portrait/glass-lens-rim-1440.webp 1440w
        "
        sizes="(max-width: 640px) 325px, (max-width: 896px) 384px, 448px"
      />
      <img
        src="/assets/portrait/glass-lens-rim.png"
        alt=""
        width="1440"
        height="1333"
        decoding="async"
      />
    </picture>
  </figure>
</div>
```

Do not add an `aria-label` to the wrapper. The photograph's `alt` text is the single accessible description. The decorative rim must have `aria-hidden="true"`, and its image must use `alt=""`.

### Replace the current portrait CSS

Remove the old `.portrait-lens` border, outline, border-radius, box-shadow, and backdrop-filter rules. Use the authored mask and overlay instead:

```css
.home-hero__portrait {
  grid-area: portrait;
  display: flex;
  justify-content: flex-end;
}

.portrait-glass {
  position: relative;
  width: min(100%, 28rem);
  aspect-ratio: 1440 / 1333;
  margin: 0;
  isolation: isolate;
}

.portrait-glass__photo,
.portrait-glass__rim,
.portrait-glass__rim img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.portrait-glass__photo {
  display: block;
  object-fit: cover;
  object-position: 58% 50%;
  -webkit-mask-image: url('/assets/portrait/glass-lens-mask.png');
  mask-image: url('/assets/portrait/glass-lens-mask.png');
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
}

.portrait-glass__rim {
  z-index: 1;
  display: block;
  margin: 0;
  pointer-events: none;
  user-select: none;
}

.portrait-glass__rim img {
  display: block;
  object-fit: contain;
}

@media (max-width: 56rem) {
  .home-hero__portrait {
    justify-content: center;
  }

  .portrait-glass {
    width: min(100%, 24rem);
  }
}

@media (max-width: 40rem) {
  .portrait-glass {
    width: min(100%, 20.25rem);
  }
}
```

The aspect ratio must remain `1440 / 1333` in every media query. Changing only width guarantees that the mask, photograph, and rim stay registered.

### Reduced-transparency and unsupported-mask fallback

When CSS masking is unsupported, keep the real photograph visible with a simple crop rather than leaving an empty portrait:

```css
@supports not ((mask-image: url('/assets/portrait/glass-lens-mask.png')) or
  (-webkit-mask-image: url('/assets/portrait/glass-lens-mask.png'))) {
  .portrait-glass__photo {
    border-radius: 50%;
  }

  .portrait-glass__rim {
    display: none;
  }
}

@media (prefers-reduced-transparency: reduce) {
  .portrait-glass__rim {
    opacity: 0.55;
  }
}
```

If the optional `portrait-glass-fallback.webp` is produced, add it as a separate image in the markup, hide it by default, and show it only inside the unsupported-mask block. Give the visible fallback the portrait alt text and prevent the hidden duplicate from creating a second accessible description. Do not use a CSS background as the only fallback because it would have no image alternative.

## Crop Calibration

The runtime composite must use the real `profile.jpg`. Calibrate the crop only after the final mask is in place.

1. Start from the current `object-position: 58% 50%`.
2. Compare the face size and eye line against the design sketch.
3. Adjust `object-position` in increments of `1-2%`.
4. Do not use CSS transforms to stretch the subject.
5. Do not independently resize the rim or mask.
6. Check that hair, shoulders, and shirt do not collide awkwardly with the inner aperture.

If the design sketch shows more torso than `profile.jpg` can provide at the chosen aspect ratio, accept a different crop or prepare a source-backed alternate photograph. Do not synthesize missing body regions without explicit approval.

## Visual QA Matrix

Test the homepage at these viewports:

| Viewport | Theme | Required checks |
| --- | --- | --- |
| `1440 x 1024` | Light | Silhouette, desktop scale, face crop, rim sharpness |
| `1440 x 1024` | Dark | Highlight balance, no black or white alpha halo |
| `834 x 1194` | Light | Centering and fixed aspect ratio |
| `737 x 863` | Light | Annotated intermediate-width state |
| `390 x 844` | Light | Mobile scale, first-viewport rhythm, edge detail |
| `390 x 844` | Dark | Dark-background diffraction and contrast |

For each viewport:

1. Capture the rendered homepage.
2. Place the sketch and implementation in the same comparison image.
3. Create a focused comparison of the lens only.
4. Check the silhouette, rim thickness, face size, crop, edge color, highlight placement, and shadow.
5. Verify there is no stretch between breakpoints.
6. Verify there is no horizontal overflow.
7. Check the browser console for decode or asset-loading errors.

## Acceptance Criteria

The asset is ready only when all of the following are true:

- The original `public/profile.jpg` remains the portrait source.
- The outer silhouette visibly matches the selected sketch rather than a CSS oval.
- The center and exterior of the rim asset are genuinely transparent.
- The mask and rim stay pixel-aligned at every viewport.
- The lens has a variable-width contour and localized highlights.
- Prismatic colors appear only as restrained edge diffraction.
- The result works on both light and dark backgrounds without a matte halo.
- The image is sharp at device pixel ratio `2`.
- No breakpoint changes the asset's aspect ratio.
- The overlay is decorative and hidden from assistive technology.
- Reduced-transparency and unsupported-mask states retain a usable portrait.
- `npm run build` succeeds.
- `git diff --check` succeeds.
- The focused lens comparison has no remaining P0, P1, or P2 mismatch.
- `design-qa.md` is updated with the new evidence and ends with `final result: passed`.

## What Not to Do

- Do not keep tuning CSS borders and shadows as the primary lens effect.
- Do not use `border-radius` as the final silhouette.
- Do not apply different aspect ratios at different breakpoints.
- Do not bake the white page background into the rim.
- Do not ship a generated or altered copy of Nigel's headshot.
- Do not place a pale-blue translucent fill over the photograph.
- Do not distribute a full rainbow uniformly around the contour.
- Do not export with a white or black matte.
- Do not use a wide feather that softens the portrait boundary.
- Do not give the decorative rim its own accessible name.

## Recommended Implementation Order

1. Lock the `1440 x 1333` coordinate system.
2. Author and validate `glass-lens-mask.png`.
3. Author the neutral transparent rim.
4. Export the `720px`, `1440px`, and PNG fallback rim files.
5. Test the assets over white, dark, gray, and checkerboard backgrounds.
6. Replace the `.portrait-lens` markup and CSS in `HomeHero.astro`.
7. Calibrate the real headshot crop.
8. Add a precomposited fallback if needed.
9. Run the responsive light/dark browser checks.
10. Compare the final lens and sketch in one image and update `design-qa.md`.
11. Run `npm run build` and `git diff --check`.
