import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const DEFAULT_MEDIA_PUBLIC_BASE_URL = 'http://localhost:9000/ctg-media';

function getMediaPublicBaseUrl(): URL {
  const configuredBaseUrl =
    process.env.MEDIA_PUBLIC_BASE_URL ?? DEFAULT_MEDIA_PUBLIC_BASE_URL;

  const baseUrl = new URL(configuredBaseUrl);

  if (baseUrl.protocol !== 'http:' && baseUrl.protocol !== 'https:') {
    throw new Error(
      'MEDIA_PUBLIC_BASE_URL must use the http or https protocol.',
    );
  }

  if (
    baseUrl.username ||
    baseUrl.password ||
    baseUrl.search ||
    baseUrl.hash ||
    baseUrl.hostname.includes('*')
  ) {
    throw new Error(
      'MEDIA_PUBLIC_BASE_URL must be a plain, non-wildcard public base URL.',
    );
  }

  return baseUrl;
}

const mediaPublicBaseUrl = getMediaPublicBaseUrl();
const mediaPublicBasePath = mediaPublicBaseUrl.pathname.replace(/\/+$/, '');

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_MEDIA_PUBLIC_BASE_URL: `${mediaPublicBaseUrl.origin}${mediaPublicBasePath}`,
  },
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
    unoptimized: true,
    remotePatterns: [
      new URL(`${mediaPublicBaseUrl.origin}${mediaPublicBasePath}/images/**`),
    ],
    dangerouslyAllowLocalIP: process.env.MEDIA_ALLOW_LOCAL_IP === 'true',
  },
};
export default withNextIntl(nextConfig);
