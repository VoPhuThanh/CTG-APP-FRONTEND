import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';

import { getPageBanner } from './api/banner.api';
import {
  PAGE_BANNER_PLACEMENTS,
  type PublicBanner,
} from './types/banner.types';
import {
  getLocalizedBannerSubtitle,
  getLocalizedBannerTitle,
} from '@/shared/utils/localized-field';
import { getPublicMediaSource } from '@/shared/utils/public-media-asset';
import { MainPageBanner } from '@/shared/components/pages/main-page-banner';

const banner: PublicBanner = {
  id: 'banner-1',
  placement: 'club',
  titleEn: 'Clubs',
  titleVi: 'Câu lạc bộ',
  subtitleEn: 'Find your club',
  subtitleVi: 'Tìm câu lạc bộ',
  imageAsset: {
    id: 'desktop',
    url: 'https://media.example.com/desktop.jpg',
    altTextEn: 'Club interior',
    altTextVi: 'Không gian câu lạc bộ',
    width: 1920,
    height: 600,
    mimeType: 'image/jpeg',
  },
  mobileImageAsset: null,
  linkUrlEn: null,
  linkUrlVi: null,
  linkTarget: 'self',
};

test('maps public pages to the canonical backend placements', () => {
  assert.deepEqual(PAGE_BANNER_PLACEMENTS, {
    clubs: 'club',
    services: 'service',
    memberships: 'membership',
    news: 'news',
    contact: 'contact',
  });
});

test('requests one canonical placement and selects the first backend-ordered banner', async () => {
  const originalFetch = globalThis.fetch;
  const requestedUrls: string[] = [];
  globalThis.fetch = (async (input) => {
    requestedUrls.push(String(input));
    return new Response(
      JSON.stringify([banner, { ...banner, id: 'banner-2' }]),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      },
    );
  }) as typeof fetch;

  try {
    assert.equal((await getPageBanner('clubs'))?.id, 'banner-1');
    assert.deepEqual(requestedUrls, [
      'http://localhost:3000/banners/public?placement=club',
    ]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('returns no selected banner when the public placement response is empty', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response('[]', {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })) as typeof fetch;

  try {
    assert.equal(await getPageBanner('news'), null);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('returns no selected banner when the public banner API fails', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ message: 'Unavailable' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    })) as typeof fetch;

  try {
    assert.equal(await getPageBanner('services'), null);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('localizes banner fields with cross-locale and missing-text fallbacks', () => {
  assert.equal(getLocalizedBannerTitle(banner, 'vi'), 'Câu lạc bộ');
  assert.equal(getLocalizedBannerSubtitle(banner, 'en'), 'Find your club');
  assert.equal(
    getLocalizedBannerTitle({ ...banner, titleVi: null }, 'vi'),
    'Clubs',
  );
  assert.equal(
    getLocalizedBannerSubtitle(
      { ...banner, subtitleEn: null, subtitleVi: null },
      'en',
    ),
    '',
  );
});

test('resolves managed desktop media and leaves absent mobile media to desktop fallback', () => {
  assert.equal(
    getPublicMediaSource(banner.imageAsset),
    'https://media.example.com/desktop.jpg',
  );
  assert.equal(getPublicMediaSource(banner.mobileImageAsset), null);
  assert.equal(
    getPublicMediaSource({ ...banner.imageAsset!, url: 'https//invalid' }),
    null,
  );
});

test('renders managed desktop and mobile sources through the shared responsive banner', () => {
  const mobileImageAsset = {
    ...banner.imageAsset!,
    id: 'mobile',
    url: 'https://media.example.com/mobile.jpg',
    altTextEn: 'Mobile club interior',
  };
  const markup = renderToStaticMarkup(
    <MainPageBanner
      page="clubs"
      imageAsset={banner.imageAsset}
      mobileImageAsset={mobileImageAsset}
      locale="en"
      imageAlt="Fallback club alt"
      title="Clubs"
    />,
  );

  assert.match(markup, /https:\/\/media\.example\.com\/desktop\.jpg/);
  assert.match(markup, /https:\/\/media\.example\.com\/mobile\.jpg/);
  assert.match(markup, /hidden sm:block/);
  assert.match(markup, /sm:hidden/);
  assert.match(markup, /Mobile club interior/);
  assert.doesNotMatch(markup, /page-banners\/clubs\.jpg/);
});
