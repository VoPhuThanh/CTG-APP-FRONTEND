import { Flame, Gauge, ImageOff, Timer } from 'lucide-react';
import Image from 'next/image';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { PublicServiceVariant } from '@/modules/services/types/service.types';
import { getRenderableServiceImageSource } from '@/modules/services/utils/service-image';
import {
  getLocalizedName,
  getLocalizedShortDescription,
} from '@/shared/utils/localized-field';

type VariantMetadataLabels = {
  duration: (minutes: number) => string;
  caloriesRange: (min: number, max: number) => string;
  caloriesFrom: (min: number) => string;
  caloriesUpTo: (max: number) => string;
  skillLevel: (skillLevel: PublicServiceVariant['skillLevel']) => string;
};

type ServiceVariantCardProps = {
  variant: PublicServiceVariant;
  serviceSlug: string;
  locale: Locale;
  imageUnavailableLabel: string;
  detailLinkLabel: string;
  metadataLabels: VariantMetadataLabels;
};

export function ServiceVariantCard({
  variant,
  serviceSlug,
  locale,
  imageUnavailableLabel,
  detailLinkLabel,
  metadataLabels,
}: Readonly<ServiceVariantCardProps>) {
  const name = getLocalizedName(variant, locale);
  const description = getLocalizedShortDescription(variant, locale);
  const imageSource = getRenderableServiceImageSource(variant.imageUrl);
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
      href={`/services/${encodeURIComponent(serviceSlug)}/${encodeURIComponent(variant.slug)}`}
      aria-label={detailLinkLabel}
      className="group block h-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700"
    >
      <article className="flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
        <div className="relative aspect-16/10 overflow-hidden bg-slate-900">
          {imageSource ? (
            <Image
              src={imageSource}
              alt={name}
              fill
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 50vw, 33vw"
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

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/55 to-transparent"
          />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">
            {name}
          </h3>

          {description ? (
            <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
              {description}
            </p>
          ) : null}

          <div className="mt-auto flex flex-wrap gap-2 pt-6 text-xs font-bold text-slate-600">
            {variant.durationMinutes !== null ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                <Timer aria-hidden="true" className="size-3.5 text-red-700" />
                {metadataLabels.duration(variant.durationMinutes)}
              </span>
            ) : null}

            {caloriesLabel ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                <Flame aria-hidden="true" className="size-3.5 text-red-700" />
                {caloriesLabel}
              </span>
            ) : null}

            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
              <Gauge aria-hidden="true" className="size-3.5 text-red-700" />
              {metadataLabels.skillLevel(variant.skillLevel)}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
