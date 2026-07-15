'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  getPublicServices,
  getPublicServiceVariants,
} from '@/modules/services/api/service.api';
import type {
  PaginatedPublicServiceVariants,
  PublicService,
  PublicServiceVariant,
} from '@/modules/services/types/service.types';

const VARIANT_PAGE_SIZE = 9;

type ServiceRequestStatus = 'ready' | 'loading' | 'error';

type VariantCacheEntry = {
  pages: Record<number, PaginatedPublicServiceVariants>;
  visibleThrough: number;
  loadingPage: number | null;
  failedPage: number | null;
};

type VariantCache = Record<string, VariantCacheEntry>;
type HistoryMode = 'push' | 'replace' | 'none';

type UseServicePageControllerOptions = {
  initialServices: PublicService[];
  initialSelectedSlug: string;
  initialVariants: PaginatedPublicServiceVariants | null;
  initialServicesError: boolean;
  initialVariantsError: boolean;
};

function createEmptyVariantEntry(): VariantCacheEntry {
  return {
    pages: {},
    visibleThrough: 1,
    loadingPage: null,
    failedPage: null,
  };
}

function createInitialVariantCache({
  selectedSlug,
  variants,
  hasError,
}: {
  selectedSlug: string;
  variants: PaginatedPublicServiceVariants | null;
  hasError: boolean;
}): VariantCache {
  if (!selectedSlug) {
    return {};
  }

  return {
    [selectedSlug]: {
      ...createEmptyVariantEntry(),
      pages: variants ? { 1: variants } : {},
      failedPage: hasError ? 1 : null,
    },
  };
}

function updateServiceQuery(slug: string, mode: Exclude<HistoryMode, 'none'>) {
  const url = new URL(window.location.href);
  url.searchParams.set('service', slug);

  const nextUrl = `${url.pathname}${url.search}${url.hash}`;

  if (mode === 'push') {
    window.history.pushState(null, '', nextUrl);
    return;
  }

  window.history.replaceState(null, '', nextUrl);
}

function sortServices(services: PublicService[]): PublicService[] {
  return [...services].sort(
    (left, right) => left.displayOrder - right.displayOrder,
  );
}

function getVisibleVariants(entry?: VariantCacheEntry): PublicServiceVariant[] {
  if (!entry) {
    return [];
  }

  const seenIds = new Set<string>();
  const variants: PublicServiceVariant[] = [];

  for (let page = 1; page <= entry.visibleThrough; page += 1) {
    for (const variant of entry.pages[page]?.data ?? []) {
      if (!seenIds.has(variant.id)) {
        seenIds.add(variant.id);
        variants.push(variant);
      }
    }
  }

  return variants;
}

export function useServicePageController({
  initialServices,
  initialSelectedSlug,
  initialVariants,
  initialServicesError,
  initialVariantsError,
}: UseServicePageControllerOptions) {
  const [services, setServices] = useState(() => sortServices(initialServices));
  const [servicesStatus, setServicesStatus] = useState<ServiceRequestStatus>(
    initialServicesError ? 'error' : 'ready',
  );
  const [selectedSlug, setSelectedSlug] = useState(initialSelectedSlug);
  const [variantCache, setVariantCache] = useState<VariantCache>(() =>
    createInitialVariantCache({
      selectedSlug: initialSelectedSlug,
      variants: initialVariants,
      hasError: initialVariantsError,
    }),
  );

  const servicesRef = useRef(services);
  const selectedSlugRef = useRef(selectedSlug);
  const variantCacheRef = useRef(variantCache);
  const variantAbortControllerRef = useRef<AbortController | null>(null);
  const servicesAbortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    servicesRef.current = services;
  }, [services]);

  useEffect(() => {
    selectedSlugRef.current = selectedSlug;
  }, [selectedSlug]);

  useEffect(() => {
    variantCacheRef.current = variantCache;
  }, [variantCache]);

  useEffect(
    () => () => {
      variantAbortControllerRef.current?.abort();
      servicesAbortControllerRef.current?.abort();
    },
    [],
  );

  const fetchVariantPage = useCallback(async (slug: string, page: number) => {
    variantAbortControllerRef.current?.abort();

    const controller = new AbortController();
    variantAbortControllerRef.current = controller;

    setVariantCache((current) => {
      const entry = current[slug] ?? createEmptyVariantEntry();
      const next = {
        ...current,
        [slug]: {
          ...entry,
          loadingPage: page,
          failedPage: null,
        },
      };
      variantCacheRef.current = next;
      return next;
    });

    try {
      const response = await getPublicServiceVariants(slug, {
        page,
        limit: VARIANT_PAGE_SIZE,
        signal: controller.signal,
      });

      if (controller.signal.aborted) {
        return;
      }

      setVariantCache((current) => {
        const entry = current[slug] ?? createEmptyVariantEntry();
        const next = {
          ...current,
          [slug]: {
            ...entry,
            pages: {
              ...entry.pages,
              [page]: response,
            },
            visibleThrough:
              selectedSlugRef.current === slug
                ? Math.max(entry.visibleThrough, page)
                : entry.visibleThrough,
            loadingPage: null,
            failedPage: null,
          },
        };
        variantCacheRef.current = next;
        return next;
      });
    } catch {
      if (controller.signal.aborted) {
        return;
      }

      setVariantCache((current) => {
        const entry = current[slug] ?? createEmptyVariantEntry();
        const next = {
          ...current,
          [slug]: {
            ...entry,
            loadingPage: null,
            failedPage: page,
          },
        };
        variantCacheRef.current = next;
        return next;
      });
    } finally {
      if (variantAbortControllerRef.current === controller) {
        variantAbortControllerRef.current = null;
      }
    }
  }, []);

  const activateService = useCallback(
    (slug: string, historyMode: HistoryMode) => {
      const service = servicesRef.current.find((item) => item.slug === slug);

      if (!service) {
        return;
      }

      if (slug === selectedSlugRef.current && historyMode === 'push') {
        return;
      }

      variantAbortControllerRef.current?.abort();
      variantAbortControllerRef.current = null;
      selectedSlugRef.current = slug;
      setSelectedSlug(slug);

      const cachedEntry = variantCacheRef.current[slug];

      setVariantCache((current) => {
        const entry = current[slug];

        if (!entry) {
          return current;
        }

        const next = {
          ...current,
          [slug]: {
            ...entry,
            visibleThrough: 1,
            loadingPage: null,
            failedPage: null,
          },
        };
        variantCacheRef.current = next;
        return next;
      });

      if (historyMode !== 'none') {
        updateServiceQuery(slug, historyMode);
      }

      if (!cachedEntry?.pages[1]) {
        void fetchVariantPage(slug, 1);
      }
    },
    [fetchVariantPage],
  );

  useEffect(() => {
    if (services.length === 0 || !selectedSlug) {
      return;
    }

    const requestedSlug = new URL(window.location.href).searchParams.get(
      'service',
    );

    if (requestedSlug !== selectedSlug) {
      updateServiceQuery(selectedSlug, 'replace');
    }

    const handlePopState = () => {
      const slugFromUrl = new URL(window.location.href).searchParams.get(
        'service',
      );
      const nextService =
        servicesRef.current.find((service) => service.slug === slugFromUrl) ??
        servicesRef.current[0];

      if (!nextService) {
        return;
      }

      activateService(nextService.slug, 'none');

      if (slugFromUrl !== nextService.slug) {
        updateServiceQuery(nextService.slug, 'replace');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [activateService, selectedSlug, services.length]);

  const retryServices = useCallback(async () => {
    servicesAbortControllerRef.current?.abort();

    const controller = new AbortController();
    servicesAbortControllerRef.current = controller;
    setServicesStatus('loading');

    try {
      const response = sortServices(await getPublicServices());

      if (controller.signal.aborted) {
        return;
      }

      servicesRef.current = response;
      setServices(response);
      setServicesStatus('ready');

      if (response.length === 0) {
        selectedSlugRef.current = '';
        setSelectedSlug('');
        return;
      }

      const requestedSlug = new URL(window.location.href).searchParams.get(
        'service',
      );
      const nextService =
        response.find((service) => service.slug === requestedSlug) ??
        response[0];

      activateService(nextService.slug, 'replace');
    } catch {
      if (!controller.signal.aborted) {
        setServicesStatus('error');
      }
    } finally {
      if (servicesAbortControllerRef.current === controller) {
        servicesAbortControllerRef.current = null;
      }
    }
  }, [activateService]);

  const selectedService = useMemo(
    () => services.find((service) => service.slug === selectedSlug),
    [selectedSlug, services],
  );
  const selectedEntry = selectedSlug ? variantCache[selectedSlug] : undefined;
  const visibleVariants = useMemo(
    () => getVisibleVariants(selectedEntry),
    [selectedEntry],
  );
  const visibleMeta = selectedEntry
    ? (selectedEntry.pages[selectedEntry.visibleThrough]?.meta ??
      selectedEntry.pages[1]?.meta)
    : undefined;
  const isInitialLoading =
    selectedEntry?.loadingPage === 1 && !selectedEntry.pages[1];
  const isLoadingMore = (selectedEntry?.loadingPage ?? 0) > 1;
  const hasVariantError = Boolean(
    selectedEntry && selectedEntry.failedPage !== null,
  );

  const loadMore = useCallback(() => {
    if (!selectedSlug || !selectedEntry || selectedEntry.loadingPage !== null) {
      return;
    }

    const nextPage = selectedEntry.visibleThrough + 1;
    const cachedPage = selectedEntry.pages[nextPage];

    if (cachedPage) {
      setVariantCache((current) => {
        const entry = current[selectedSlug];

        if (!entry) {
          return current;
        }

        const next = {
          ...current,
          [selectedSlug]: {
            ...entry,
            visibleThrough: nextPage,
            failedPage: null,
          },
        };
        variantCacheRef.current = next;
        return next;
      });
      return;
    }

    void fetchVariantPage(selectedSlug, nextPage);
  }, [fetchVariantPage, selectedEntry, selectedSlug]);

  const retryVariants = useCallback(() => {
    if (!selectedSlug) {
      return;
    }

    void fetchVariantPage(selectedSlug, selectedEntry?.failedPage ?? 1);
  }, [fetchVariantPage, selectedEntry?.failedPage, selectedSlug]);

  const selectService = useCallback(
    (slug: string) => activateService(slug, 'push'),
    [activateService],
  );

  return {
    services,
    servicesStatus,
    selectedSlug,
    selectedService,
    visibleVariants,
    visibleMeta,
    isInitialLoading: Boolean(isInitialLoading),
    isLoadingMore,
    hasVariantError,
    selectService,
    retryServices,
    retryVariants,
    loadMore,
  };
}
