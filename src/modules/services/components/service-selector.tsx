import { Dumbbell } from 'lucide-react';
import Image from 'next/image';

import type { Locale } from '@/i18n/routing';
import type { PublicService } from '@/modules/services/types/service.types';
import { CornerBreadcrumbHover } from '@/shared/components/media/corner-breadcrumb-hover';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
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
      className="group relative block aspect-square w-full overflow-hidden bg-slate-950 text-left outline-none focus-visible:ring-4 focus-visible:ring-red-700/45 focus-visible:ring-offset-3"
    >
      {staticImageSrc ? (
        <Image
          src={staticImageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 359px) calc(100vw - 40px), (max-width: 767px) calc(50vw - 30px), (max-width: 1279px) calc(33vw - 32px), 390px"
          className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105"
        />
      ) : hasManagedImage ? (
        <PublicMediaImage
          asset={imageAsset}
          locale={locale}
          fallbackAlt={imageAlt}
          sizes="(max-width: 359px) calc(100vw - 40px), (max-width: 767px) calc(50vw - 30px), (max-width: 1279px) calc(33vw - 32px), 390px"
          className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-to-br from-slate-950 via-slate-800 to-red-950 px-5 text-center text-white/75">
          <Dumbbell aria-hidden="true" className="size-9" />

          <span className="text-xs font-semibold uppercase tracking-widest">
            {imageUnavailableLabel}
          </span>
        </div>
      )}

      {/* Constant darkening for title readability */}
      <div aria-hidden="true" className="absolute inset-0 z-[1] bg-black/20" />

      {/* Red tint appears only while hovering or keyboard focusing */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-red-900/0 transition-colors duration-300 group-hover:bg-red-900/50 group-focus-visible:bg-red-900/50"
      />

      <CornerBreadcrumbHover
        className="size-44 sm:size-52 xl:size-60"
        imageClassName="opacity-35"
      />

      <span className="absolute inset-0 z-10 flex items-center justify-center p-5 text-center text-[28px] font-bold uppercase leading-tight tracking-wide text-white drop-shadow-lg">
        {label}
      </span>
    </button>
  );
}

type ServiceSelectorProps = {
  services: PublicService[];
  selectedSlug: string;
  locale: Locale;
  ariaLabel: string;
  imageUnavailableLabel: string;
  getSelectLabel: (name: string) => string;
  onSelect: (slug: string) => void;
};

export function ServiceSelector({
  services,
  selectedSlug,
  locale,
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
