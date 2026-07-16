import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/posts',
        destination: '/news',
        permanent: true,
      },
      {
        source: '/posts/:slug',
        destination: '/news/:slug',
        permanent: true,
      },
      {
        source: '/en/posts',
        destination: '/en/news',
        permanent: true,
      },
      {
        source: '/en/posts/:slug',
        destination: '/en/news/:slug',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
  },
};

export default withNextIntl(nextConfig);
