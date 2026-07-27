import assert from 'node:assert/strict';
import test from 'node:test';

import { getPublicServices } from '../api/service.api';
import type {
  PublicService,
  PublicServiceVariant,
} from '../types/service.types';
import {
  getLocalizedName,
  getLocalizedShortDescription,
} from '../../../shared/utils/localized-field';
import { getPublicMediaSource } from '../../../shared/utils/public-media-asset';
import {
  getFilteredServiceVariants,
  getVisibleServiceVariants,
  resolveServiceFilter,
  SERVICE_VARIANT_BATCH_SIZE,
} from './service-page-state';

function createVariant(index: number, serviceId: string): PublicServiceVariant {
  return {
    id: `variant-${index}`,
    serviceId,
    nameEn: `Class ${index}`,
    nameVi: `Lớp ${index}`,
    slug: `class-${index}`,
    shortDescriptionEn: `English description ${index}`,
    shortDescriptionVi: `Mô tả tiếng Việt ${index}`,
    descriptionEn: null,
    descriptionVi: null,
    imageAsset: null,
    durationMinutes: 60,
    caloriesBurnedMin: 200,
    caloriesBurnedMax: 400,
    skillLevel: 'all_levels',
    displayOrder: index,
    isFeatured: false,
  };
}

function createService(
  id: string,
  slug: string,
  variants: PublicServiceVariant[],
): PublicService {
  return {
    id,
    nameEn: `${slug} English`,
    nameVi: `${slug} Tiếng Việt`,
    slug,
    shortDescriptionEn: null,
    shortDescriptionVi: null,
    descriptionEn: null,
    descriptionVi: null,
    imageAsset: null,
    displayOrder: 0,
    isFeatured: false,
    variants,
  };
}

const gymVariants = Array.from({ length: 8 }, (_, index) =>
  createVariant(index + 1, 'gym-id'),
);
const danceVariants = Array.from({ length: 7 }, (_, index) =>
  createVariant(index + 9, 'dance-id'),
);
const services = [
  createService('gym-id', 'gym', gymVariants),
  createService('dance-id', 'dance', danceVariants),
];

test('starts with every unique nested variant and an initial window of six', () => {
  const allVariants = getFilteredServiceVariants(services, '');
  const visible = getVisibleServiceVariants(
    allVariants,
    SERVICE_VARIANT_BATCH_SIZE,
  );

  assert.equal(allVariants.length, 15);
  assert.equal(visible.length, 6);
  assert.deepEqual(
    visible.map(({ variant }) => variant.id),
    gymVariants.slice(0, 6).map((variant) => variant.id),
  );
});

test('reveals six more, clamps the final batch, and exhausts the button state', () => {
  const allVariants = getFilteredServiceVariants(services, '');
  const secondWindow = getVisibleServiceVariants(allVariants, 12);
  const finalWindow = getVisibleServiceVariants(allVariants, 18);

  assert.equal(secondWindow.length, 12);
  assert.equal(secondWindow.length < allVariants.length, true);
  assert.equal(finalWindow.length, 15);
  assert.equal(finalWindow.length < allVariants.length, false);
});

test('filters locally, resets the window to six, and restores all variants', () => {
  const filtered = getFilteredServiceVariants(services, 'gym');
  const resetWindow = getVisibleServiceVariants(
    filtered,
    SERVICE_VARIANT_BATCH_SIZE,
  );
  const restored = getFilteredServiceVariants(services, '');

  assert.equal(filtered.length, 8);
  assert.equal(resetWindow.length, 6);
  assert.ok(filtered.every(({ service }) => service.slug === 'gym'));
  assert.equal(restored.length, 15);
  assert.equal(resolveServiceFilter(services, 'missing'), '');
});

test('deduplicates repeated nested records and handles empty service results', () => {
  const duplicate = createService('duplicate-id', 'duplicate', [
    gymVariants[0],
  ]);

  assert.equal(
    getFilteredServiceVariants([...services, duplicate], '').length,
    15,
  );
  assert.deepEqual(getFilteredServiceVariants([], ''), []);
  assert.deepEqual(
    getFilteredServiceVariants([createService('empty', 'empty', [])], ''),
    [],
  );
});

test('uses localized labels and descriptions and safely omits missing media', () => {
  const variant = gymVariants[0];

  assert.equal(getLocalizedName(variant, 'en'), 'Class 1');
  assert.equal(getLocalizedName(variant, 'vi'), 'Lớp 1');
  assert.equal(
    getLocalizedShortDescription(variant, 'vi'),
    'Mô tả tiếng Việt 1',
  );
  assert.equal(getPublicMediaSource(null), null);
});

test('loads the nested services package with one public services request', async () => {
  const previousFetch = globalThis.fetch;
  const requestUrls: string[] = [];

  globalThis.fetch = async (input) => {
    requestUrls.push(String(input));
    return new Response(JSON.stringify(services), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  try {
    const response = await getPublicServices();

    assert.equal(response[0].variants.length, 8);
    assert.equal(requestUrls.length, 1);
    assert.match(requestUrls[0], /\/services\/public$/);
    assert.doesNotMatch(requestUrls[0], /\/variants/);
  } finally {
    globalThis.fetch = previousFetch;
  }
});
