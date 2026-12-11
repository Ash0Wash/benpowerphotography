import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import sharp from 'sharp';
import GalleryClient from '../../components/GalleryClient';

export function generateMetadata() {
  return { title: 'Street' };
}

export default async function StreetPhotography() {
  const dirPath = path.join(process.cwd(), 'public', 'images', 'street-photography');
  let imagesData = [];
  try {
    const files = fs.readdirSync(dirPath);
    const imageFiles = files
      .filter((file) => file.match(/\.(jpg|jpeg|png|webp|avif)$/i) && file !== 'cover.jpg')
      .sort(new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' }).compare);

    imagesData = await Promise.all(
      imageFiles.map(async (file) => {
        const metadata = await sharp(path.join(dirPath, file)).metadata();
        return {
          src: file,
          width: metadata.width || 1200,
          height: metadata.height || 800,
        };
      })
    );
  } catch (e) {
    console.error('Directory not found:', dirPath);
  }

  return (
    <div className="container">
      <div className="gallery-detail-bar">
        <Link href="/work" className="gallery-detail-back">
          ← Work
        </Link>
        <h1 className="gallery-detail-title">Street</h1>
      </div>
      <GalleryClient images={imagesData} folderPath="/images/street-photography" title="Street Photography" />
    </div>
  );
}
