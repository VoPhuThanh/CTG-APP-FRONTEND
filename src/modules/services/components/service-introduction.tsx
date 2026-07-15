import type { Locale } from '@/i18n/routing';
import type { PublicService } from '@/modules/services/types/service.types';
import {
  getLocalizedDescription,
  getLocalizedName,
  getLocalizedShortDescription,
} from '@/shared/utils/localized-field';

type ServiceIntroductionProps = {
  service: PublicService;
  locale: Locale;
  eyebrow: string;
  variantCountLabel?: string;
};

export function ServiceIntroduction({
  service,
  locale,
  eyebrow,
  variantCountLabel,
}: Readonly<ServiceIntroductionProps>) {
  const name = getLocalizedName(service, locale);
  const description =
    getLocalizedDescription(service, locale) ||
    getLocalizedShortDescription(service, locale);

  return (
    <div className="border-l-4 border-red-700 bg-white px-6 py-7 shadow-sm sm:px-8 sm:py-8">
      <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-red-700">
        {eyebrow}
      </p>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
          {name}
        </h2>

        {variantCountLabel ? (
          <p className="shrink-0 text-sm font-bold text-slate-500">
            {variantCountLabel}
          </p>
        ) : null}
      </div>

      {description ? (
        <p className="mt-5 max-w-4xl whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
