/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 2880, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 85, 90],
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
