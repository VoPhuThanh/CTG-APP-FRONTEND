'use client';

import { ChevronDown } from 'lucide-react';
import { useMemo, useState } from 'react';

import type { Locale } from '@/i18n/routing';
import { ClubCard } from '@/modules/clubs/components/club-card';
import type { PublicClub } from '@/modules/clubs/types/club.types';
import {
  getClubDistrict,
  getClubDistrictOptions,
} from '@/modules/clubs/utils/club-district';
import { Reveal } from '@/shared/components/motion/reveal';

type ClubGalleryProps = {
  clubs: PublicClub[];
  locale: Locale;
  title: string;
  description: string;
  districtPlaceholder: string;
  allDistrictsLabel: string;
  emptyLabel: string;
};

export function ClubGallery({
  clubs,
  locale,
  title,
  description,
  districtPlaceholder,
  allDistrictsLabel,
  emptyLabel,
}: Readonly<ClubGalleryProps>) {
  const [selectedDistrict, setSelectedDistrict] = useState('');

  const districtOptions = useMemo(
    () => getClubDistrictOptions(clubs, locale),
    [clubs, locale],
  );

  const filteredClubs = useMemo(() => {
    if (selectedDistrict === '' || selectedDistrict === 'all') {
      return clubs;
    }

    return clubs.filter(
      (club) => getClubDistrict(club, locale)?.value === selectedDistrict,
    );
  }, [clubs, locale, selectedDistrict]);

  return (
    <Reveal direction="up" distance={36} once>
      <section className="relative overflow-hidden px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.35] grayscale"
          style={{
            backgroundImage: "url('/images/post-section-bg.jpg')",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white/90"
        />

        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-slate-800 sm:text-3xl lg:text-4xl">
              {title}
            </h2>

            <p className="mx-auto mt-5 font-body max-w-2xl whitespace-pre-line text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              {description}
            </p>

            <div className="relative mx-auto mt-10 w-full max-w-90">
              <select
                value={selectedDistrict}
                onChange={(event) => setSelectedDistrict(event.target.value)}
                aria-label={districtPlaceholder}
                className="h-12 w-full font-body appearance-none border border-slate-200 bg-white px-5 pr-12 text-left text-base text-slate-700 outline-none transition focus:border-red-700 focus:ring-2 focus:ring-red-700/15"
              >
                <option value="" disabled>
                  {districtPlaceholder}
                </option>

                <option value="all">{allDistrictsLabel}</option>

                {districtOptions.map((district) => (
                  <option key={district.value} value={district.value}>
                    {district.label}
                  </option>
                ))}
              </select>

              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-slate-700"
              />
            </div>
          </div>

          {filteredClubs.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredClubs.map((club) => (
                <ClubCard key={club.id} club={club} locale={locale} />
              ))}
            </div>
          ) : (
            <p className="mt-14 text-center text-base text-slate-600">
              {emptyLabel}
            </p>
          )}
        </div>
      </section>
    </Reveal>
  );
}
