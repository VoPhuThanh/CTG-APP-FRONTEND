import type { Locale } from '@/i18n/routing';
import type { PublicClub } from '@/modules/clubs/types/club.types';

export type ClubDistrictOption = {
  value: string;
  label: string;
};

type DistrictMatch = {
  value: string;
  label: string;
};

function normalizeDistrict(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function extractVietnameseDistrict(address: string): DistrictMatch | null {
  const thuDucMatch = address.match(/(?:Thành phố|TP\.?)\s+Thủ Đức/i);

  if (thuDucMatch) {
    return {
      value: 'thu-duc',
      label: thuDucMatch[0],
    };
  }

  const districtMatch = address.match(/(?:Quận|Huyện|Phường)\s+([^,]+)/i);

  if (!districtMatch) {
    return null;
  }

  return {
    value: normalizeDistrict(districtMatch[1]),
    label: districtMatch[0].trim(),
  };
}

function extractEnglishDistrict(address: string): DistrictMatch | null {
  const thuDucMatch = address.match(/Thu Duc City/i);

  if (thuDucMatch) {
    return {
      value: 'thu-duc',
      label: thuDucMatch[0],
    };
  }

  const prefixMatch = address.match(
    /(?:Rural District|District|Ward)\s+([^,]+)/i,
  );

  if (prefixMatch) {
    return {
      value: normalizeDistrict(prefixMatch[1]),
      label: prefixMatch[0].trim(),
    };
  }

  const suffixMatch = address.match(/([^,]+?)\s+(?:Rural\s+)?District\b/i);

  if (!suffixMatch) {
    return null;
  }

  return {
    value: normalizeDistrict(suffixMatch[1]),
    label: suffixMatch[0].trim(),
  };
}

export function getClubDistrict(
  club: PublicClub,
  locale: Locale,
): ClubDistrictOption | null {
  const vietnameseDistrict = extractVietnameseDistrict(club.addressVi);
  const englishDistrict = extractEnglishDistrict(club.addressEn);

  const value = vietnameseDistrict?.value ?? englishDistrict?.value;

  if (!value) {
    return null;
  }

  const label =
    locale === 'en'
      ? (englishDistrict?.label ?? vietnameseDistrict?.label)
      : (vietnameseDistrict?.label ?? englishDistrict?.label);

  if (!label) {
    return null;
  }

  return {
    value,
    label,
  };
}

export function getClubDistrictOptions(
  clubs: PublicClub[],
  locale: Locale,
): ClubDistrictOption[] {
  const districts = new Map<string, ClubDistrictOption>();

  for (const club of clubs) {
    const district = getClubDistrict(club, locale);

    if (district && !districts.has(district.value)) {
      districts.set(district.value, district);
    }
  }

  return Array.from(districts.values()).sort((left, right) =>
    left.label.localeCompare(right.label, locale, {
      numeric: true,
    }),
  );
}
