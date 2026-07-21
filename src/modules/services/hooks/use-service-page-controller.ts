'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import type { PublicService } from '@/modules/services/types/service.types';
import {
  getFilteredServiceVariants,
  getVisibleServiceVariants,
  resolveServiceFilter,
  SERVICE_VARIANT_BATCH_SIZE,
} from '@/modules/services/utils/service-page-state';

type HistoryMode = 'push' | 'replace';

type UseServicePageControllerOptions = {
  initialServices: PublicService[];
  initialSelectedSlug: string;
  initialServicesError: boolean;
};

function updateServiceQuery(slug: string, mode: HistoryMode) {
  const url = new URL(window.location.href);

  if (slug) {
    url.searchParams.set('service', slug);
  } else {
    url.searchParams.delete('service');
  }

  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  window.history[mode === 'push' ? 'pushState' : 'replaceState'](
    null,
    '',
    nextUrl,
  );
}

export function useServicePageController({
  initialServices,
  initialSelectedSlug,
  initialServicesError,
}: UseServicePageControllerOptions) {
  const services = initialServices;
  const [selectedSlug, setSelectedSlug] = useState(() =>
    resolveServiceFilter(services, initialSelectedSlug),
  );
  const [visibleCount, setVisibleCount] = useState(SERVICE_VARIANT_BATCH_SIZE);

  useEffect(() => {
    const requestedSlug = new URL(window.location.href).searchParams.get(
      'service',
    );
    const normalizedSlug = resolveServiceFilter(services, requestedSlug);

    if (requestedSlug !== (normalizedSlug || null)) {
      updateServiceQuery(normalizedSlug, 'replace');
    }

    const handlePopState = () => {
      const slugFromUrl = new URL(window.location.href).searchParams.get(
        'service',
      );

      setSelectedSlug(resolveServiceFilter(services, slugFromUrl));
      setVisibleCount(SERVICE_VARIANT_BATCH_SIZE);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [services]);

  const filteredVariants = useMemo(
    () => getFilteredServiceVariants(services, selectedSlug),
    [selectedSlug, services],
  );
  const visibleVariants = useMemo(
    () => getVisibleServiceVariants(filteredVariants, visibleCount),
    [filteredVariants, visibleCount],
  );
  const selectedService = useMemo(
    () => services.find((service) => service.slug === selectedSlug) ?? null,
    [selectedSlug, services],
  );

  const selectService = useCallback(
    (slug: string) => {
      if (slug === selectedSlug) {
        return;
      }

      setSelectedSlug(slug);
      setVisibleCount(SERVICE_VARIANT_BATCH_SIZE);
      updateServiceQuery(slug, 'push');
    },
    [selectedSlug],
  );

  const loadMore = useCallback(() => {
    setVisibleCount((current) =>
      Math.min(current + SERVICE_VARIANT_BATCH_SIZE, filteredVariants.length),
    );
  }, [filteredVariants.length]);

  return {
    services,
    servicesStatus: initialServicesError
      ? ('error' as const)
      : ('ready' as const),
    selectedSlug,
    selectedService,
    filteredVariantCount: filteredVariants.length,
    visibleVariants,
    hasMore: visibleVariants.length < filteredVariants.length,
    selectService,
    loadMore,
  };
}
