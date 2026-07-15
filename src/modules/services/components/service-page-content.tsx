'use client';

import { AlertCircle, LoaderCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';

import type { Locale } from '@/i18n/routing';
import { ServiceIntroduction } from '@/modules/services/components/service-introduction';
import { ServiceSelector } from '@/modules/services/components/service-selector';
import { ServiceVariantGrid } from '@/modules/services/components/service-variant-grid';
import { useServicePageController } from '@/modules/services/hooks/use-service-page-controller';
import type {
  PaginatedPublicServiceVariants,
  PublicService,
  PublicServiceVariant,
} from '@/modules/services/types/service.types';
import { Reveal } from '@/shared/components/motion/reveal';
import { Button } from '@/shared/components/ui/button';
import { getLocalizedName } from '@/shared/utils/localized-field';

const SKILL_LEVEL_KEYS = {
  beginner: 'beginner',
  intermediate: 'intermediate',
  advanced: 'advanced',
  all_levels: 'allLevels',
} as const;

type ServicePageContentProps = {
  initialServices: PublicService[];
  initialSelectedSlug: string;
  initialVariants: PaginatedPublicServiceVariants | null;
  initialServicesError: boolean;
  initialVariantsError: boolean;
  locale: Locale;
};

export function ServicePageContent({
  initialServices,
  initialSelectedSlug,
  initialVariants,
  initialServicesError,
  initialVariantsError,
  locale,
}: Readonly<ServicePageContentProps>) {
  const t = useTranslations('services');
  const {
    services,
    servicesStatus,
    selectedSlug,
    selectedService,
    visibleVariants,
    visibleMeta,
    isInitialLoading,
    isLoadingMore,
    hasVariantError,
    selectService,
    retryServices,
    retryVariants,
    loadMore,
  } = useServicePageController({
    initialServices,
    initialSelectedSlug,
    initialVariants,
    initialServicesError,
    initialVariantsError,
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
      skillLevel: (skillLevel: PublicServiceVariant['skillLevel']) => {
        const key =
          SKILL_LEVEL_KEYS[skillLevel as keyof typeof SKILL_LEVEL_KEYS] ??
          'allLevels';
        return t(`variants.skillLevels.${key}`);
      },
    }),
    [t],
  );

  return (
    <Reveal direction="up" distance={32} once>
      <section className="relative overflow-hidden bg-slate-50 px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(185,28,28,0.08),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(15,23,42,0.07),transparent_35%)]"
        />

        <div className="relative mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-red-700">
              {t('selector.eyebrow')}
            </p>
            <h2 className="mt-3 text-2xl font-black uppercase tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              {t('selector.title')}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {t('selector.description')}
            </p>
          </div>

          {servicesStatus === 'error' ? (
            <div
              role="alert"
              className="mt-10 flex flex-col items-center gap-5 border border-red-200 bg-white px-6 py-10 text-center text-red-900"
            >
              <AlertCircle aria-hidden="true" className="size-8 text-red-700" />
              <p className="font-semibold">{t('states.servicesError')}</p>
              <Button
                type="button"
                onClick={() => void retryServices()}
                className="bg-red-700 px-6 font-extrabold uppercase text-white hover:bg-red-800"
              >
                {t('actions.retry')}
              </Button>
            </div>
          ) : null}

          {servicesStatus === 'loading' ? (
            <div
              role="status"
              className="mt-10 flex items-center justify-center gap-3 border border-slate-200 bg-white px-6 py-10 font-semibold text-slate-600"
            >
              <LoaderCircle
                aria-hidden="true"
                className="animate-spin text-red-700 motion-reduce:animate-none"
              />
              {t('actions.loading')}
            </div>
          ) : null}

          {servicesStatus === 'ready' && services.length === 0 ? (
            <div className="mt-10 border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-slate-600">
              {t('states.noServices')}
            </div>
          ) : null}

          {servicesStatus === 'ready' && selectedService ? (
            <>
              <div className="mt-10">
                <ServiceSelector
                  services={services}
                  selectedSlug={selectedSlug}
                  locale={locale}
                  ariaLabel={t('selector.ariaLabel')}
                  imageUnavailableLabel={t('states.imageUnavailable')}
                  getSelectLabel={(name) =>
                    t('selector.selectAriaLabel', { name })
                  }
                  onSelect={selectService}
                />
              </div>

              <div id="selected-service-panel" className="mt-10 space-y-12">
                <ServiceIntroduction
                  service={selectedService}
                  locale={locale}
                  eyebrow={t('selected.eyebrow')}
                  variantCountLabel={
                    visibleMeta
                      ? t('selected.variantCount', {
                          count: visibleMeta.totalItems,
                        })
                      : undefined
                  }
                />

                <ServiceVariantGrid
                  variants={visibleVariants}
                  serviceSlug={selectedService.slug}
                  locale={locale}
                  title={t('variants.title', {
                    service: getLocalizedName(selectedService, locale),
                  })}
                  emptyLabel={t('states.noVariants')}
                  errorLabel={t('states.variantsError')}
                  retryLabel={t('actions.retry')}
                  loadMoreLabel={t('actions.loadMore')}
                  loadingLabel={t('actions.loading')}
                  imageUnavailableLabel={t('states.imageUnavailable')}
                  getDetailLinkLabel={(name) =>
                    t('actions.viewVariant', { name })
                  }
                  isInitialLoading={isInitialLoading}
                  isLoadingMore={isLoadingMore}
                  hasError={hasVariantError}
                  hasMore={visibleMeta?.hasNextPage ?? false}
                  metadataLabels={metadataLabels}
                  onRetry={retryVariants}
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
