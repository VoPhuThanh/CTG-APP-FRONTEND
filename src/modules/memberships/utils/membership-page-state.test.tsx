import assert from 'node:assert/strict';
import test from 'node:test';

import { renderToStaticMarkup } from 'react-dom/server';

import { getPublicMembershipLevels } from '@/modules/memberships/api/membership.api';
import { MembershipBenefitsTable } from '@/modules/memberships/components/membership-benefits-table';
import type {
  PublicMembershipBenefit,
  PublicMembershipLevel,
  PublicMembershipPlan,
} from '@/modules/memberships/types/membership.types';
import {
  getLocalizedMembershipDescription,
  getLocalizedMembershipName,
} from '@/modules/memberships/utils/membership-localization';
import {
  getMembershipBenefitUnion,
  membershipIncludesBenefit,
} from '@/modules/memberships/utils/membership-comparison';
import {
  getInitialMembershipPageSelection,
  resolveMembershipPageSelection,
  selectMembershipLevel,
  selectMembershipPlan,
} from '@/modules/memberships/utils/membership-page-state';
import { getMembershipPricing } from '@/modules/memberships/utils/membership-price';
import { sortMembershipLevels } from '@/modules/memberships/utils/membership-selection';
import { getPublicMediaSource } from '@/shared/utils/public-media-asset';

const towelBenefit: PublicMembershipBenefit = {
  id: 'benefit-towel',
  nameEn: 'Unlimited towel',
  nameVi: 'Khăn không giới hạn',
  descriptionEn: null,
  descriptionVi: null,
  displayOrder: 2,
};

const yogaBenefit: PublicMembershipBenefit = {
  id: 'benefit-yoga',
  nameEn: '',
  nameVi: 'Lớp Yoga',
  descriptionEn: '',
  descriptionVi: 'Tham gia lớp Yoga tại câu lạc bộ đã chọn.',
  displayOrder: 1,
};

function plan(
  id: string,
  levelId: string,
  durationMonths: number,
  isFeatured = false,
): PublicMembershipPlan {
  return {
    id,
    levelId,
    durationMonths,
    totalPrice: '900.00',
    currency: 'USD',
    labelEn: null,
    labelVi: null,
    isFeatured,
    displayOrder: durationMonths,
  };
}

const basicLevel: PublicMembershipLevel = {
  id: 'level-basic',
  nameEn: 'Basic',
  nameVi: 'Cơ bản',
  slug: 'basic',
  shortDescriptionEn: null,
  shortDescriptionVi: null,
  descriptionEn: null,
  descriptionVi: null,
  imageAsset: null,
  isFeatured: false,
  displayOrder: 1,
  plans: [
    plan('basic-12', 'level-basic', 12),
    plan('basic-24', 'level-basic', 24, true),
  ],
  benefits: [towelBenefit],
};

const premiumLevel: PublicMembershipLevel = {
  id: 'level-premium',
  nameEn: 'Premium',
  nameVi: 'Cao cấp',
  slug: 'premium',
  shortDescriptionEn: null,
  shortDescriptionVi: null,
  descriptionEn: null,
  descriptionVi: null,
  imageAsset: {
    id: 'asset-premium',
    url: '/images/premium.png',
    altTextEn: 'Premium member',
    altTextVi: 'Hội viên cao cấp',
    width: 800,
    height: 900,
    mimeType: 'image/png',
  },
  isFeatured: true,
  displayOrder: 2,
  plans: [plan('premium-6', 'level-premium', 6)],
  benefits: [yogaBenefit, towelBenefit],
};

test('selects featured defaults and keeps a valid plan when selection changes', () => {
  const levels = sortMembershipLevels([premiumLevel, basicLevel]);
  const initial = getInitialMembershipPageSelection(levels);

  assert.deepEqual(initial, {
    levelId: 'level-premium',
    planId: 'premium-6',
  });

  const changedLevel = selectMembershipLevel(levels, initial, 'level-basic');
  assert.deepEqual(changedLevel, {
    levelId: 'level-basic',
    planId: 'basic-24',
  });

  const changedPlan = selectMembershipPlan(levels, changedLevel, 'basic-12');
  assert.equal(changedPlan.planId, 'basic-12');

  const invalidPlan = selectMembershipPlan(levels, changedPlan, 'premium-6');
  assert.deepEqual(invalidPlan, changedPlan);
});

test('repairs stale selections and handles an empty catalogue', () => {
  const repaired = resolveMembershipPageSelection([basicLevel], {
    levelId: 'missing',
    planId: 'missing',
  });

  assert.equal(repaired.levelId, 'level-basic');
  assert.equal(repaired.planId, 'basic-24');
  assert.deepEqual(getInitialMembershipPageSelection([]), {
    levelId: '',
    planId: '',
  });
});

test('calculates monthly and daily prices from the authoritative total', () => {
  const pricing = getMembershipPricing(
    plan('three-month', 'level-basic', 3),
    'en',
  );

  assert.deepEqual(pricing, {
    total: '$900.00',
    monthly: '$300.00',
    daily: '$10.00',
  });
  assert.equal(
    getMembershipPricing(
      { ...plan('invalid', 'level-basic', 3), durationMonths: 0 },
      'en',
    ),
    null,
  );
});

test('builds the benefit matrix by stable ID and renders missing cells empty', () => {
  const levels = sortMembershipLevels([basicLevel, premiumLevel]);
  const benefits = getMembershipBenefitUnion(levels);

  assert.deepEqual(
    benefits.map((benefit) => benefit.id),
    ['benefit-yoga', 'benefit-towel'],
  );
  assert.equal(membershipIncludesBenefit(basicLevel, 'benefit-yoga'), false);
  assert.equal(membershipIncludesBenefit(premiumLevel, 'benefit-yoga'), true);

  const markup = renderToStaticMarkup(
    <MembershipBenefitsTable
      levels={levels}
      benefits={benefits}
      locale="en"
      benefitColumnLabel="Benefits"
      tableCaption="Membership benefit comparison"
      includedLabel="Included"
      notIncludedLabel="Not included"
    />,
  );

  assert.match(markup, /<table/);
  assert.match(markup, /<thead/);
  assert.match(markup, /Basic/);
  assert.match(markup, /Premium/);
  assert.match(markup, /Not included/);
});

test('falls back across locales and omits missing media safely', () => {
  assert.equal(getLocalizedMembershipName(yogaBenefit, 'en'), 'Lớp Yoga');
  assert.equal(
    getLocalizedMembershipDescription(yogaBenefit, 'en'),
    'Tham gia lớp Yoga tại câu lạc bộ đã chọn.',
  );
  assert.equal(
    getPublicMediaSource(premiumLevel.imageAsset),
    '/images/premium.png',
  );
  assert.equal(getPublicMediaSource(basicLevel.imageAsset), null);
});

test('membership selections stay local after the single catalogue request', async () => {
  const originalFetch = globalThis.fetch;
  let requestCount = 0;

  globalThis.fetch = async (input) => {
    requestCount += 1;
    assert.equal(
      String(input),
      'http://localhost:3000/memberships/public/levels',
    );

    return new Response(JSON.stringify([basicLevel, premiumLevel]), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  try {
    const levels = await getPublicMembershipLevels();
    const initial = getInitialMembershipPageSelection(levels);
    const nextLevel = selectMembershipLevel(levels, initial, 'level-basic');
    selectMembershipPlan(levels, nextLevel, 'basic-12');

    assert.equal(requestCount, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
