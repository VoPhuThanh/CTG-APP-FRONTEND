import Image from 'next/image';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { PublicService } from '@/modules/services/types/service.types';
import { PublicMediaImage } from '@/shared/components/media/public-media-image';
import { getLocalizedName } from '@/shared/utils/localized-field';
import { getPublicMediaSource } from '@/shared/utils/public-media-asset';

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
          className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-linear-to-br from-zinc-900 via-zinc-800 to-red-950" />
      )}

      <div className="absolute inset-0 bg-black/20 transition duration-300 group-hover:bg-red-900/70" />

      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-28 -translate-x-1/2 -skew-x-12 bg-white/10 opacity-0 transition duration-300 group-hover:opacity-100" />

      <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
        <h3 className="text-2xl font-black uppercase tracking-tight text-white drop-shadow-lg transition duration-300 group-hover:scale-105 md:text-3xl">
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
        className="object-cover transition duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-black/35 transition duration-300 group-hover:bg-red-900/70" />

      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-28 -translate-x-1/2 -skew-x-12 bg-white/10 opacity-0 transition duration-300 group-hover:opacity-100" />

      <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
        <h3 className="text-2xl font-black uppercase tracking-tight text-white drop-shadow-lg transition duration-300 group-hover:scale-105 md:text-3xl">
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
    <section className="relative overflow-hidden bg-slate-50 px-5 py-14 text-center sm:px-8 sm:py-16 xl:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(148,163,184,0.18),transparent_55%)]" />

      <div className="relative mx-auto max-w-455">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-black uppercase tracking-wide text-slate-700">
            {title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-6 text-slate-600">
            {subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 xl:mt-14 xl:grid-cols-4">
          {visibleServices.map((service) => (
            <ServiceCard key={service.id} service={service} locale={locale} />
          ))}

          <SeeMoreCard label={seeMoreLabel} />
        </div>
      </div>
    </section>
  );
}
