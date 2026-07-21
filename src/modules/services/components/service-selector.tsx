import { Check, Dumbbell } from 'lucide-react';
import Image from 'next/image';

import type { Locale } from '@/i18n/routing';
import type { PublicService } from '@/modules/services/types/service.types';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import { cn } from '@/shared/lib/utils';
import { getLocalizedName } from '@/shared/utils/localized-field';
import { getPublicMediaSource } from '@/shared/utils/public-media-asset';

type SelectorCardProps = {
  label: string;
  imageAlt: string;
  imageAsset?: PublicService['imageAsset'];
  staticImageSrc?: string;
  locale: Locale;
  isSelected: boolean;
  imageUnavailableLabel: string;
  selectLabel: string;
  onSelect: () => void;
};

function SelectorCard({
  label,
  imageAlt,
  imageAsset,
  staticImageSrc,
  locale,
  isSelected,
  imageUnavailableLabel,
  selectLabel,
  onSelect,
}: Readonly<SelectorCardProps>) {
  const hasManagedImage = Boolean(getPublicMediaSource(imageAsset));

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      aria-controls="selected-service-panel"
      aria-label={selectLabel}
      onClick={onSelect}
      className={cn(
        'group relative block aspect-4/3 w-full overflow-hidden bg-slate-950 text-left outline-none transition duration-300 focus-visible:ring-4 focus-visible:ring-red-700/45 focus-visible:ring-offset-3',
        isSelected
          ? 'ring-4 ring-red-700 ring-offset-3'
          : 'ring-1 ring-slate-300 hover:-translate-y-1 hover:shadow-xl',
      )}
    >
      {staticImageSrc ? (
        <Image
          src={staticImageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 359px) calc(100vw - 40px), (max-width: 767px) calc(50vw - 30px), (max-width: 1279px) calc(33vw - 32px), 368px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      ) : hasManagedImage ? (
        <PublicMediaImage
          asset={imageAsset}
          locale={locale}
          fallbackAlt={imageAlt}
          sizes="(max-width: 359px) calc(100vw - 40px), (max-width: 767px) calc(50vw - 30px), (max-width: 1279px) calc(33vw - 32px), 368px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-to-br from-slate-950 via-slate-800 to-red-950 px-5 text-center text-white/75">
          <Dumbbell aria-hidden="true" className="size-8 sm:size-9" />
          <span className="text-[0.65rem] font-semibold uppercase tracking-widest sm:text-xs">
            {imageUnavailableLabel}
          </span>
        </div>
      )}

      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 bg-linear-to-t from-black/95 via-black/25 to-black/5 transition',
          isSelected ? 'from-red-950' : 'group-hover:from-red-950/90',
        )}
      />

      {isSelected ? (
        <span className="absolute right-3 top-3 flex size-7 items-center justify-center bg-red-700 text-white shadow-lg sm:size-8">
          <Check aria-hidden="true" className="size-4" strokeWidth={3} />
        </span>
      ) : null}

      <span className="absolute inset-x-0 bottom-0 border-b-4 border-red-700 p-4 text-center text-sm font-black uppercase tracking-wide text-white drop-shadow-lg sm:p-5 sm:text-base lg:text-lg">
        {label}
      </span>
    </button>
  );
}

type ServiceSelectorProps = {
  services: PublicService[];
  selectedSlug: string;
  locale: Locale;
  allLabel: string;
  allImageAlt: string;
  ariaLabel: string;
  imageUnavailableLabel: string;
  getSelectLabel: (name: string) => string;
  onSelect: (slug: string) => void;
};

export function ServiceSelector({
  services,
  selectedSlug,
  locale,
  allLabel,
  allImageAlt,
  ariaLabel,
  imageUnavailableLabel,
  getSelectLabel,
  onSelect,
}: Readonly<ServiceSelectorProps>) {
  return (
    <ul
      aria-label={ariaLabel}
      className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:gap-6"
    >
      <li>
        <SelectorCard
          label={allLabel}
          imageAlt={allImageAlt}
          staticImageSrc="/images/services-see-more.jpg"
          locale={locale}
          isSelected={!selectedSlug}
          imageUnavailableLabel={imageUnavailableLabel}
          selectLabel={getSelectLabel(allLabel)}
          onSelect={() => onSelect('')}
        />
      </li>

      {services.map((service) => {
        const name = getLocalizedName(service, locale);

        return (
          <li key={service.id}>
            <SelectorCard
              label={name}
              imageAlt={name}
              imageAsset={service.imageAsset}
              locale={locale}
              isSelected={service.slug === selectedSlug}
              imageUnavailableLabel={imageUnavailableLabel}
              selectLabel={getSelectLabel(name)}
              onSelect={() => onSelect(service.slug)}
            />
          </li>
        );
      })}
    </ul>
  );
}
