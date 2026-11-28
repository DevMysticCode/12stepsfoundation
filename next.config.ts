import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
  // The Resources listing page was removed; its family guides now live on For Families.
  // Temporary (307) so the page can be restored later without browsers caching the redirect.
  async redirects() {
    return [{ source: '/resources', destination: '/for-families#guides', permanent: false }];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};
export default config;
