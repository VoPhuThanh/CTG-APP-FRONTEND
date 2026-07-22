import { Clock3, MapPin, Phone } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { PublicClub } from '@/modules/clubs/types/club.types';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import { Reveal } from '@/shared/components/motion/reveal';
import {
  getLocalizedAddress,
  getLocalizedDescription,
  getLocalizedName,
  getLocalizedOpeningHours,
} from '@/shared/utils/localized-field';
import {
  getLocalizedAssetAlt,
  getPublicMediaSource,
} from '@/shared/utils/public-media-asset';

type ClubIntroductionSectionProps = {
  club: PublicClub;
  locale: Locale;
  addressLabel: string;
  openingHoursLabel: string;
  phoneLabel: string;
  scheduleButtonLabel: string;
  membershipsButtonLabel: string;
};

export function ClubIntroductionSection({
  club,
  locale,
  addressLabel,
  openingHoursLabel,
  phoneLabel,
  scheduleButtonLabel,
  membershipsButtonLabel,
}: Readonly<ClubIntroductionSectionProps>) {
  const name = getLocalizedName(club, locale);
  const address = getLocalizedAddress(club, locale);
  const openingHours = getLocalizedOpeningHours(club, locale);
  const description = getLocalizedDescription(club, locale);

  const introductionImageSrc = getPublicMediaSource(club.coverImageAsset);

  const imageAlt = getLocalizedAssetAlt(club.coverImageAsset, locale, name);

  const headingStyle = introductionImageSrc
    ? {
        backgroundImage: `linear-gradient(
          rgba(127, 29, 29, 0.2),
          rgba(15, 23, 42, 0.45)
        ), url(${JSON.stringify(introductionImageSrc)})`,
      }
    : undefined;

  return (
    <Reveal direction="up" distance={36} once>
      <section className="relative overflow-hidden bg-white px-5 py-14 base:px-8 base:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-50"
          style={{
            backgroundImage:
              'repeating-linear-gradient(135deg, transparent 0, transparent 145px, rgba(148,163,184,0.09) 145px, rgba(148,163,184,0.09) 165px, transparent 165px, transparent 260px)',
          }}
        />

        <div className="relative mx-auto grid max-w-6xl items-start gap-10 xl:grid-cols-2 xl:gap-16">
          <div>
            <h2
              style={headingStyle}
              className={`max-w-xl bg-cover bg-center text-4xl leading-[1.05] font-black tracking-tight uppercase base:text-5xl xl:text-7xl ${
                introductionImageSrc
                  ? 'bg-clip-text text-transparent'
                  : 'text-slate-900'
              }`}
            >
              {name}
            </h2>

            <div className="mt-10 space-y-7 text-slate-700">
              <div>
                <h3 className="text-base font-extrabold text-slate-800 uppercase">
                  {addressLabel}
                </h3>

                <div className="mt-2 flex items-start gap-3">
                  <MapPin
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0"
                    strokeWidth={2.5}
                  />

                  <p className="text-base font-body leading-7">{address}</p>
                </div>
              </div>

              {openingHours ? (
                <div>
                  <h3 className="text-base font-extrabold text-slate-800 uppercase">
                    {openingHoursLabel}
                  </h3>

                  <div className="mt-2 flex items-start gap-3">
                    <Clock3
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0"
                      strokeWidth={2.5}
                    />

                    <p className="text-base leading-7 whitespace-pre-line">
                      {openingHours}
                    </p>
                  </div>
                </div>
              ) : null}

              {club.phoneNumbers.length > 0 ? (
                <div>
                  <h3 className="text-base font-extrabold text-slate-800 uppercase">
                    {phoneLabel}
                  </h3>

                  <div className="mt-2 space-y-2">
                    {club.phoneNumbers.map((phoneNumber) => (
                      <div
                        key={phoneNumber}
                        className="flex items-center gap-3"
                      >
                        <Phone
                          aria-hidden="true"
                          className="size-4 shrink-0"
                          strokeWidth={2.5}
                        />

                        <a
                          href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                          className="text-base text-red-700 transition-colors hover:text-red-900"
                        >
                          {phoneNumber}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-8 space-y-2">
              <Link
                href="/schedule"
                className="flex min-h-13 w-full items-center justify-center bg-red-700 px-6 py-3 text-center text-base font-bold font-body text-white uppercase transition hover:bg-red-800"
              >
                {scheduleButtonLabel}
              </Link>

              <Link
                href="/memberships"
                className="flex min-h-13 w-full items-center justify-center bg-slate-700 px-6 py-3 text-center text-base font-bold font-body text-white uppercase transition hover:bg-slate-800"
              >
                {membershipsButtonLabel}
              </Link>
            </div>

            {description ? (
              <p className="mt-5 text-base leading-7 whitespace-pre-line text-slate-700">
                {description}
              </p>
            ) : null}
          </div>

          <div className="relative aspect-square overflow-hidden bg-slate-200">
            {introductionImageSrc ? (
              <PublicMediaImage
                asset={club.coverImageAsset}
                locale={locale}
                fallbackAlt={imageAlt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-linear-to-br from-slate-800 to-red-950" />
            )}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
