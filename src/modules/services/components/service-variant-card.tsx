import { Flame, ImageOff, Timer } from 'lucide-react';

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
  caloriesRange: (min: number, max: number) => string;
  caloriesFrom: (min: number) => string;
  caloriesUpTo: (max: number) => string;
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

  const caloriesLabel =
    variant.caloriesBurnedMin !== null && variant.caloriesBurnedMax !== null
      ? metadataLabels.caloriesRange(
          variant.caloriesBurnedMin,
          variant.caloriesBurnedMax,
        )
      : variant.caloriesBurnedMin !== null
        ? metadataLabels.caloriesFrom(variant.caloriesBurnedMin)
        : variant.caloriesBurnedMax !== null
          ? metadataLabels.caloriesUpTo(variant.caloriesBurnedMax)
          : null;

  return (
    <Link
      href={`/services/${encodeURIComponent(
        serviceSlug,
      )}/${encodeURIComponent(variant.slug)}`}
      aria-label={detailLinkLabel}
      className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700"
    >
      <article className="flex h-full flex-col overflow-hidden border border-slate-200 bg-white shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
        <div className="relative aspect-16/10 overflow-hidden bg-slate-900">
          {imageSource ? (
            <PublicMediaImage
              asset={variant.imageAsset}
              locale={locale}
              fallbackAlt={name}
              sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) calc(50vw - 44px), 368px"
              className="object-cover transition duration-500 group-hover:scale-105"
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

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-slate-500">
            {serviceName}
          </p>
          <h3 className="mt-2 text-xl font-black uppercase tracking-tight text-red-700">
            {name}
          </h3>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-slate-600">
            {variant.durationMinutes !== null ? (
              <span className="inline-flex items-center gap-1.5">
                <Timer aria-hidden="true" className="size-3.5 text-red-700" />
                {metadataLabels.duration(variant.durationMinutes)}
              </span>
            ) : null}

            {caloriesLabel ? (
              <span className="inline-flex items-center gap-1.5">
                <Flame aria-hidden="true" className="size-3.5 text-red-700" />
                {caloriesLabel}
              </span>
            ) : null}
          </div>

          {description ? (
            <p className="mt-4 line-clamp-4 text-sm leading-6 text-slate-600">
              {description}
            </p>
          ) : null}
        </div>
      </article>
    </Link>
  );
}
