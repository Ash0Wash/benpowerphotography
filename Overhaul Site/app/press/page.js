import fs from 'fs';
import path from 'path';
import PressClient from './PressClient';
import sharp from 'sharp';

export const metadata = {
  title: 'Press & Media',
  description: 'Concert and portrait imagery for press and media usage.',
};

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);

function collectVisiblePaths(dirPath, publicDir, hiddenSet, out = []) {
  if (!fs.existsSync(dirPath)) return out;

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      collectVisiblePaths(fullPath, publicDir, hiddenSet, out);
    } else if (IMAGE_EXTS.has(path.extname(entry.name).toLowerCase())) {
      const relativePath = path.relative(publicDir, fullPath).replace(/\\/g, '/');
      const src = `/${relativePath}`;
      if (!hiddenSet.has(src)) {
        out.push({ fullPath, src });
      }
    }
  }

  return out;
}

export default async function PressPage() {
  const publicDir = path.join(process.cwd(), 'public');
  const concertsDir = path.join(publicDir, 'images', 'concerts');
  const portraitsDir = path.join(publicDir, 'images', 'portraits');

  let hiddenImages = [];
  try {
    const hiddenListPath = path.join(process.cwd(), 'app', 'press', 'hidden-images.json');
    if (fs.existsSync(hiddenListPath)) {
      hiddenImages = JSON.parse(fs.readFileSync(hiddenListPath, 'utf8'));
    }
  } catch (err) {
    console.error('Error reading hidden-images.json:', err);
  }
  const hiddenSet = new Set(hiddenImages);

  let imageOrder = [];
  try {
    const orderListPath = path.join(process.cwd(), 'app', 'press', 'image-order.json');
    if (fs.existsSync(orderListPath)) {
      imageOrder = JSON.parse(fs.readFileSync(orderListPath, 'utf8'));
    }
  } catch (err) {
    console.error('Error reading image-order.json:', err);
  }
  const orderMap = new Map(imageOrder.map((src, idx) => [src, idx]));

  const visibleEntries = [
    ...collectVisiblePaths(concertsDir, publicDir, hiddenSet),
    ...collectVisiblePaths(portraitsDir, publicDir, hiddenSet),
  ];

  const allImages = await Promise.all(
    visibleEntries.map(async ({ fullPath, src }) => {
      try {
        const meta = await sharp(fullPath).metadata();
        return {
          src,
          width: meta.width || 800,
          height: meta.height || 1200,
        };
      } catch {
        return { src, width: 800, height: 1200 };
      }
    })
  );

  allImages.sort((a, b) => {
    const indexA = orderMap.get(a.src);
    const indexB = orderMap.get(b.src);
    if (indexA !== undefined && indexB !== undefined) return indexA - indexB;
    if (indexA !== undefined) return -1;
    if (indexB !== undefined) return 1;
    return a.src.localeCompare(b.src);
  });

  return <PressClient initialImages={allImages} />;
}
