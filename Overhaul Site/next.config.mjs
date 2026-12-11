/** @type {import('next').NextConfig} */
const NON_GALLERY_PUBLIC_IMAGE_EXCLUDES = [
  './public/images/hero/**/*',
  './public/images/hero-fast/**/*',
  './public/images/cars/**/*',
  './public/images/street-photography/**/*',
  './public/images/misc/**/*',
];

const nextConfig = {
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 2880, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 80, 85, 90],
    minimumCacheTTL: 31536000,
  },
  outputFileTracingExcludes: {
    '/api/pinterest-image': NON_GALLERY_PUBLIC_IMAGE_EXCLUDES,
    '/api/pinterest-feed': NON_GALLERY_PUBLIC_IMAGE_EXCLUDES,
    '/api/admin/work-panels': ['./public/images/**/*'],
    '/press': NON_GALLERY_PUBLIC_IMAGE_EXCLUDES,
  },
  async redirects() {
    return [
      {
        source: '/work/concerts/steve-lacy-gallagher-square',
        destination: '/work/concerts/steve-lacy',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
