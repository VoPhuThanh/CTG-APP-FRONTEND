import type { Locale } from '@/i18n/routing';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import { Reveal } from '@/shared/components/motion/reveal';
import type { PublicMediaAsset } from '@/shared/types/public-media-asset.types';
import {
  getLocalizedAssetAlt,
  getPublicMediaSource,
} from '@/shared/utils/public-media-asset';

type ServiceVariantIntroductionProps = {
  name: string;
  description: string;
  locale: Locale;
  modelImageAsset: PublicMediaAsset | null;
  modelImageAlt: string;
};

export function ServiceVariantIntroduction({
  name,
  description,
  locale,
  modelImageAsset,
  modelImageAlt,
}: Readonly<ServiceVariantIntroductionProps>) {
  const resolvedModelImageSrc = getPublicMediaSource(modelImageAsset);

  const resolvedModelImageAlt = getLocalizedAssetAlt(
    modelImageAsset,
    locale,
    modelImageAlt,
  );

  return (
    <section className="relative overflow-hidden bg-white px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-3/5 opacity-70 lg:block"
        style={{
          backgroundImage:
            'repeating-linear-gradient(132deg, transparent 0, transparent 82px, rgb(248 250 252) 82px, rgb(248 250 252) 104px, transparent 104px, transparent 158px)',
        }}
      />

      <div
        className={`relative mx-auto grid max-w-6xl items-center gap-10 ${
          resolvedModelImageSrc
            ? 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14'
            : ''
        }`}
      >
        <Reveal
          direction="left"
          distance={28}
          once
          className="overflow-visible"
        >
          <div
            className={
              resolvedModelImageSrc ? '' : 'mx-auto max-w-3xl text-center'
            }
          >
            <h2 className="bg-linear-to-r from-slate-950 via-red-800 to-amber-500 bg-clip-text py-2 text-[2.5rem] leading-[1.2] font-black break-words text-transparent uppercase sm:text-5xl lg:text-6xl">
              {name}
            </h2>

            {description ? (
              <p className="mt-7 text-sm leading-7 whitespace-pre-line text-slate-600 sm:text-base sm:leading-8">
                {description}
              </p>
            ) : null}
          </div>
        </Reveal>

        {resolvedModelImageSrc ? (
          <Reveal direction="right" distance={28} once>
            <div className="relative mx-auto h-[22rem] w-full max-w-2xl sm:h-[30rem] lg:h-[34rem]">
              <PublicMediaImage
                asset={modelImageAsset}
                locale={locale}
                fallbackAlt={resolvedModelImageAlt}
                sizes="(max-width: 1023px) calc(100vw - 40px), 55vw"
                className="object-contain object-center"
              />
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
