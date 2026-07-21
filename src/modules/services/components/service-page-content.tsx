'use client';

import { AlertCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';

import type { Locale } from '@/i18n/routing';
import { ServiceSelector } from '@/modules/services/components/service-selector';
import { ServiceVariantGrid } from '@/modules/services/components/service-variant-grid';
import { useServicePageController } from '@/modules/services/hooks/use-service-page-controller';
import type { PublicService } from '@/modules/services/types/service.types';
import { Reveal } from '@/shared/components/motion/reveal';
import { getLocalizedName } from '@/shared/utils/localized-field';

type ServicePageContentProps = {
  initialServices: PublicService[];
  initialSelectedSlug: string;
  initialServicesError: boolean;
  locale: Locale;
};

export function ServicePageContent({
  initialServices,
  initialSelectedSlug,
  initialServicesError,
  locale,
}: Readonly<ServicePageContentProps>) {
  const t = useTranslations('services');
  const {
    services,
    servicesStatus,
    selectedSlug,
    selectedService,
    filteredVariantCount,
    visibleVariants,
    hasMore,
    selectService,
    loadMore,
  } = useServicePageController({
    initialServices,
    initialSelectedSlug,
    initialServicesError,
  });

  const metadataLabels = useMemo(
    () => ({
      duration: (minutes: number) =>
        t('variants.metadata.duration', { minutes }),
      caloriesRange: (min: number, max: number) =>
        t('variants.metadata.caloriesRange', { min, max }),
      caloriesFrom: (min: number) =>
        t('variants.metadata.caloriesFrom', { min }),
      caloriesUpTo: (max: number) =>
        t('variants.metadata.caloriesUpTo', { max }),
    }),
    [t],
  );

  const variantTitle = selectedService
    ? t('variants.title', {
        service: getLocalizedName(selectedService, locale),
      })
    : t('variants.allTitle');

  return (
    <Reveal direction="up" distance={32} once>
      <section className="relative overflow-hidden bg-[#f7f7f5] px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(ellipse_at_center,transparent_0,transparent_44%,rgba(185,28,28,0.055)_45%,transparent_47%),linear-gradient(135deg,transparent_0,transparent_48%,rgba(148,163,184,0.07)_49%,transparent_51%)] [background-size:520px_260px,760px_520px]"
        />

        <div className="relative mx-auto max-w-6xl">
          <header className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-red-700">
              {t('selector.eyebrow')}
            </p>
            <h2 className="mt-3 text-2xl font-black uppercase tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              {t('selector.title')}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {t('selector.description')}
            </p>
          </header>

          {servicesStatus === 'error' ? (
            <div
              role="alert"
              className="mt-10 flex flex-col items-center gap-4 border border-red-200 bg-white px-6 py-10 text-center text-red-900"
            >
              <AlertCircle aria-hidden="true" className="size-8 text-red-700" />
              <p className="font-semibold">{t('states.servicesError')}</p>
            </div>
          ) : null}

          {servicesStatus === 'ready' && services.length === 0 ? (
            <div className="mt-10 border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-slate-600">
              {t('states.noServices')}
            </div>
          ) : null}

          {servicesStatus === 'ready' && services.length > 0 ? (
            <>
              <div className="mt-10 sm:mt-12">
                <ServiceSelector
                  services={services}
                  selectedSlug={selectedSlug}
                  locale={locale}
                  allLabel={t('selector.all')}
                  allImageAlt={t('selector.allImageAlt')}
                  ariaLabel={t('selector.ariaLabel')}
                  imageUnavailableLabel={t('states.imageUnavailable')}
                  getSelectLabel={(name) =>
                    t('selector.selectAriaLabel', { name })
                  }
                  onSelect={selectService}
                />
              </div>

              <div id="selected-service-panel" className="mt-14 sm:mt-16">
                <ServiceVariantGrid
                  items={visibleVariants}
                  locale={locale}
                  title={variantTitle}
                  resultCountLabel={t('variants.resultCount', {
                    visible: visibleVariants.length,
                    total: filteredVariantCount,
                  })}
                  emptyLabel={t('states.noVariants')}
                  loadMoreLabel={t('actions.loadMore')}
                  imageUnavailableLabel={t('states.imageUnavailable')}
                  getDetailLinkLabel={(name) =>
                    t('actions.viewVariant', { name })
                  }
                  hasMore={hasMore}
                  metadataLabels={metadataLabels}
                  onLoadMore={loadMore}
                />
              </div>
            </>
          ) : null}
        </div>
      </section>
    </Reveal>
  );
}
