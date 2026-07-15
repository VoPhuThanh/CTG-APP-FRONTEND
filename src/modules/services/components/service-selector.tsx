import { Check, Dumbbell } from 'lucide-react';
import Image from 'next/image';

import type { Locale } from '@/i18n/routing';
import type { PublicService } from '@/modules/services/types/service.types';
import { getRenderableServiceImageSource } from '@/modules/services/utils/service-image';
import { cn } from '@/shared/lib/utils';
import { getLocalizedName } from '@/shared/utils/localized-field';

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
      className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-4 [scrollbar-width:thin] [scrollbar-color:rgb(185_28_28)_transparent] sm:gap-5 lg:gap-6"
    >
      {services.map((service) => {
        const name = getLocalizedName(service, locale);
        const isSelected = service.slug === selectedSlug;
        const imageSource = getRenderableServiceImageSource(service.imageUrl);

        return (
          <li
            key={service.id}
            className="w-[76%] min-w-56 shrink-0 snap-start sm:w-70 lg:w-64 xl:w-68"
          >
            <button
              type="button"
              aria-pressed={isSelected}
              aria-controls="selected-service-panel"
              aria-label={getSelectLabel(name)}
              onClick={() => onSelect(service.slug)}
              className={cn(
                'group relative block aspect-4/3 w-full overflow-hidden rounded-sm bg-slate-900 text-left outline-none transition duration-300 focus-visible:ring-4 focus-visible:ring-red-700/35 focus-visible:ring-offset-3',
                isSelected
                  ? 'ring-4 ring-red-700 ring-offset-3'
                  : 'ring-1 ring-slate-200 hover:-translate-y-1 hover:shadow-xl',
              )}
            >
              {imageSource ? (
                <Image
                  src={imageSource}
                  alt={name}
                  fill
                  sizes="(max-width: 639px) 76vw, (max-width: 1023px) 280px, 272px"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-to-br from-slate-950 via-slate-800 to-red-950 px-6 text-center text-white/75">
                  <Dumbbell aria-hidden="true" className="size-9" />
                  <span className="text-xs font-semibold uppercase tracking-widest">
                    {imageUnavailableLabel}
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className={cn(
                  'absolute inset-0 bg-linear-to-t from-black via-black/25 to-transparent transition',
                  isSelected
                    ? 'from-red-950/95'
                    : 'group-hover:from-red-950/85',
                )}
              />

              {isSelected ? (
                <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-red-700 text-white shadow-lg">
                  <Check
                    aria-hidden="true"
                    className="size-4"
                    strokeWidth={3}
                  />
                </span>
              ) : null}

              <span className="absolute inset-x-0 bottom-0 p-5 text-center text-lg font-black uppercase tracking-wide text-white drop-shadow-lg">
                {name}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
