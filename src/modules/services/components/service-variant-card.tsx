import { ImageOff, Clock } from 'lucide-react';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { PublicServiceVariant } from '@/modules/services/types/service.types';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import {
  getLocalizedDescription,
  getLocalizedName,
  getLocalizedShortDescription,
} from '@/shared/utils/localized-field';
import { getPublicMediaSource } from '@/shared/utils/public-media-asset';

type VariantMetadataLabels = {
  duration: (minutes: number) => string;
};

type ServiceVariantCardProps = {
  variant: PublicServiceVariant;
  serviceSlug: string;
  serviceName: string;
  locale: Locale;
  imageUnavailableLabel: string;
  detailLinkLabel: string;
  metadataLabels: VariantMetadataLabels;
};

export function ServiceVariantCard({
  variant,
  serviceSlug,
  serviceName,
  locale,
  imageUnavailableLabel,
  detailLinkLabel,
  metadataLabels,
}: Readonly<ServiceVariantCardProps>) {
  const name = getLocalizedName(variant, locale);
  const description =
    getLocalizedShortDescription(variant, locale) ||
    getLocalizedDescription(variant, locale);

  const imageSource = getPublicMediaSource(variant.imageAsset);

  return (
    <Link
      href={`/services/${encodeURIComponent(
        serviceSlug,
      )}/${encodeURIComponent(variant.slug)}`}
      aria-label={detailLinkLabel}
      className="group block h-[556px] w-full max-w-[390px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700"
    >
      <article className="flex size-full flex-col overflow-hidden border border-slate-200 bg-white shadow-sm transition-shadow duration-300 group-hover:shadow-xl">
        {/* Image remains flush against the card edges */}
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-900">
          {imageSource ? (
            <PublicMediaImage
              asset={variant.imageAsset}
              locale={locale}
              fallbackAlt={name}
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1279px) calc(50vw - 48px), 390px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-to-br from-slate-950 via-slate-800 to-red-950 px-6 text-center text-white/70">
              <ImageOff aria-hidden="true" className="size-9" />

              <span className="text-xs font-semibold uppercase tracking-widest">
                {imageUnavailableLabel}
              </span>
            </div>
          )}
        </div>

        {/* Padding applies only to the text section */}
        <div className="flex min-h-0 flex-1 flex-col px-6 pb-6 pt-6">
          <p className="text-[18px] font-bold uppercase leading-tight tracking-wide text-slate-500">
            {serviceName}
          </p>

          <h3 className="mt-4 text-xl font-black uppercase leading-tight tracking-tight text-red-700">
            {name}
          </h3>

          {variant.durationMinutes !== null ? (
            <div className="mt-4 inline-flex items-center gap-3 font-body text-base font-normal text-[#454545]">
              <Clock
                aria-hidden="true"
                className="size-4 shrink-0 text-[#454545]"
              />

              <span>
                {metadataLabels.duration(variant.durationMinutes)}
              </span>
            </div>
          ) : null}

          {description ? (
            <p className="mt-6 line-clamp-3 font-body text-base font-normal leading-6 text-[#454545]">
              {description}
            </p>
          ) : null}
        </div>
      </article>
    </Link>
  );
}