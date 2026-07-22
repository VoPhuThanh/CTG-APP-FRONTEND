import Image from 'next/image';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { PublicService } from '@/modules/services/types/service.types';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import { getLocalizedName } from '@/shared/utils/localized-field';
import { getPublicMediaSource } from '@/shared/utils/public-media-asset';
import { CornerBreadcrumbHover } from '@/shared/components/media/corner-breadcrumb-hover';

type HomeServicesSectionProps = {
  services: PublicService[];
  locale: Locale;
  title: string;
  subtitle: string;
  seeMoreLabel: string;
};

const SEE_MORE_IMAGE_URL = '/images/services-see-more.jpg';

function getServiceHref(service: PublicService) {
  return service.slug
    ? `/services?service=${encodeURIComponent(service.slug)}`
    : '/services';
}

function ServiceCard({
  service,
  locale,
}: Readonly<{
  service: PublicService;
  locale: Locale;
}>) {
  const name = getLocalizedName(service, locale);
  const imageSource = getPublicMediaSource(service.imageAsset);

  return (
    <Link
      href={getServiceHref(service)}
      className="group relative block aspect-square overflow-hidden bg-zinc-900"
      aria-label={name}
    >
      {imageSource ? (
        <PublicMediaImage
          asset={service.imageAsset}
          locale={locale}
          fallbackAlt={name}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-linear-to-br from-zinc-900 via-zinc-800 to-red-950" />
      )}

      <div className="absolute inset-0 z-[1] bg-black/20 transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[#a50000]/70" />

      <CornerBreadcrumbHover imageClassName="opacity-25" />

      <div className="absolute inset-0 z-[3] flex items-center justify-center p-8 text-center">
        <h3 className="text-2xl font-medium uppercase tracking-normal text-white drop-shadow-lg md:text-3xl">
          {name}
        </h3>
      </div>
    </Link>
  );
}

function SeeMoreCard({ label }: Readonly<{ label: string }>) {
  return (
    <Link
      href="/services"
      className="group relative block aspect-square overflow-hidden bg-zinc-900"
      aria-label={label}
    >
      <Image
        src={SEE_MORE_IMAGE_URL}
        alt=""
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 z-[1] bg-black/35 transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[#a50000]/70" />

      <CornerBreadcrumbHover
        className="size-52 md:size-64 xl:size-72"
        imageClassName="opacity-25"
      />

      <div className="absolute inset-0 z-[3] flex items-center justify-center p-8 text-center">
        <h3 className="text-2xl font-medium uppercase tracking-normal text-white drop-shadow-lg md:text-3xl">
          {label}
        </h3>
      </div>
    </Link>
  );
}

export function HomeServicesSection({
  services,
  locale,
  title,
  subtitle,
  seeMoreLabel,
}: Readonly<HomeServicesSectionProps>) {
  const visibleServices = services.slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-[#f8f9fa] py-16 text-[#454545]">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: "url('/images/page-banners/service-banner.jpg')",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full">
        <div className="mx-auto mb-12 w-full px-4 text-center">
          <h2 className="m-0 text-[32px] font-bold uppercase leading-[1.2] text-[#454545]">
            {title}
          </h2>

          <p className="mx-auto mt-5 w-full max-w-[420px] text-[16px] font-normal leading-[1.2] text-[#454545]">
            {subtitle}
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-6 px-6 sm:grid-cols-2 xl:grid-cols-4 xl:px-7">
          {visibleServices.map((service) => (
            <ServiceCard key={service.id} service={service} locale={locale} />
          ))}

          <SeeMoreCard label={seeMoreLabel} />
        </div>
      </div>
    </section>
  );
}
