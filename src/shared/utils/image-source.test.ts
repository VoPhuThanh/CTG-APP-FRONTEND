import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getRenderableImageSource,
  isNextImageCompatibleSource,
} from './image-source';

test('accepts safe public media sources and rejects malformed values', () => {
  assert.equal(
    getRenderableImageSource('/images/card.jpg'),
    '/images/card.jpg',
  );
  assert.equal(
    getRenderableImageSource('https://cdn.example.com/image.jpg'),
    'https://cdn.example.com/image.jpg',
  );
  assert.equal(getRenderableImageSource('//cdn.example.com/image.jpg'), null);
  assert.equal(getRenderableImageSource('https//broken'), null);
});

test('optimizes only local files and the configured managed image path', () => {
  const previousBaseUrl = process.env.NEXT_PUBLIC_MEDIA_PUBLIC_BASE_URL;
  process.env.NEXT_PUBLIC_MEDIA_PUBLIC_BASE_URL =
    'https://media.example.com/ctg-media';

  try {
    assert.equal(isNextImageCompatibleSource('/images/card.jpg'), true);
    assert.equal(
      isNextImageCompatibleSource(
        'https://media.example.com/ctg-media/images/asset.jpg',
      ),
      true,
    );
    assert.equal(
      isNextImageCompatibleSource(
        'https://media.example.com/ctg-media-other/images/asset.jpg',
      ),
      false,
    );
    assert.equal(
      isNextImageCompatibleSource('https://cdn.example.com/asset.jpg'),
      false,
    );
  } finally {
    if (previousBaseUrl === undefined) {
      delete process.env.NEXT_PUBLIC_MEDIA_PUBLIC_BASE_URL;
    } else {
      process.env.NEXT_PUBLIC_MEDIA_PUBLIC_BASE_URL = previousBaseUrl;
    }
  }
});
