import { MapPin, Phone } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { PublicClub } from '@/modules/clubs/types/club.types';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import {
  getLocalizedAddress,
  getLocalizedName,
} from '@/shared/utils/localized-field';
import {
  getLocalizedAssetAlt,
  getPublicMediaSource,
} from '@/shared/utils/public-media-asset';

type ClubCardProps = {
  club: PublicClub;
  locale: Locale;
};

export function ClubCard({ club, locale }: Readonly<ClubCardProps>) {
  const name = getLocalizedName(club, locale);
  const address = getLocalizedAddress(club, locale);
  const primaryPhoneNumber = club.phoneNumbers[0];
  const href = `/clubs/${club.slug}`;

  const imageSrc = getPublicMediaSource(club.coverImageAsset);

  const imageAlt = getLocalizedAssetAlt(club.coverImageAsset, locale, name);

  return (
    <article className="overflow-hidden border border-slate-200 bg-white">
      <div className="group relative aspect-4/3 overflow-hidden bg-slate-200">
        {imageSrc ? (
          <PublicMediaImage
            asset={club.coverImageAsset}
            locale={locale}
            fallbackAlt={imageAlt}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-linear-to-br from-slate-800 to-red-950" />
        )}

        <div className="absolute inset-0 bg-red-900/0 transition duration-300 group-hover:bg-red-900/15" />

        <div className="pointer-events-none absolute inset-y-0 left-1/2 w-20 -translate-x-1/2 -skew-x-12 bg-white/15 opacity-0 transition duration-300 group-hover:opacity-100" />
      </div>

      <div className="relative min-h-44 px-6 py-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(135deg, transparent 62%, rgba(148, 163, 184, 0.08) 62%, rgba(148, 163, 184, 0.08) 72%, transparent 72%)',
          }}
        />

        <div className="relative">
          <h3>
            <Link
              href={href}
              className="text-lg font-extrabold text-red-700 uppercase transition-colors hover:text-red-900"
            >
              {name}
            </Link>
          </h3>

          <div className="mt-4 flex items-start gap-3 text-slate-700">
            <MapPin
              aria-hidden="true"
              className="mt-1 size-4 shrink-0"
              strokeWidth={2.5}
            />

            <p className="text-base leading-6">{address}</p>
          </div>

          {primaryPhoneNumber ? (
            <div className="mt-3 flex items-center gap-3">
              <Phone
                aria-hidden="true"
                className="size-4 shrink-0 text-slate-700"
                strokeWidth={2.5}
              />

              <a
                href={`tel:${primaryPhoneNumber.replace(/\s+/g, '')}`}
                className="text-base text-red-700 transition-colors hover:text-red-900"
              >
                {primaryPhoneNumber}
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
