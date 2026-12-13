import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, 'design-assets', 'portrait');
const OUTPUT_DIR = path.join(ROOT, 'public', 'assets', 'portrait');

/**
 * Rasterize one transparent SVG while preserving its sRGB color and alpha data.
 * Keeping this export step scripted makes the 720px and 1440px assets share
 * exactly the same geometry, which prevents responsive registration drift.
 */
async function exportTransparentAsset(sourceName, outputName, width, format) {
  const source = await readFile(path.join(SOURCE_DIR, sourceName));
  const image = sharp(source, { density: 144 }).resize({
    width,
    height: Math.round((width * 1333) / 1440),
    fit: 'fill',
  });

  if (format === 'webp') {
    await image.webp({ quality: 92, alphaQuality: 100, smartSubsample: true }).toFile(path.join(OUTPUT_DIR, outputName));
    return;
  }

  await image.png({ compressionLevel: 9, adaptiveFiltering: true, palette: false }).toFile(path.join(OUTPUT_DIR, outputName));
}

await mkdir(OUTPUT_DIR, { recursive: true });

await Promise.all([
  exportTransparentAsset('glass-lens-mask.svg', 'glass-lens-mask.png', 1440, 'png'),
  exportTransparentAsset('glass-lens-refraction-mask.svg', 'glass-lens-refraction-mask.png', 1440, 'png'),
  exportTransparentAsset('glass-lens-master.svg', 'glass-lens-rim.png', 1440, 'png'),
  exportTransparentAsset('glass-lens-master.svg', 'glass-lens-rim-1440.webp', 1440, 'webp'),
  exportTransparentAsset('glass-lens-master.svg', 'glass-lens-rim-720.webp', 720, 'webp'),
]);

console.log(`Generated glass-lens assets in ${OUTPUT_DIR}`);
