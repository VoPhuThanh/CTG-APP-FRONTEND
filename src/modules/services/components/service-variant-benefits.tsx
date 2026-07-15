'use client';

import {
  Activity,
  BicepsFlexed,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  PersonStanding,
  type LucideIcon,
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

import { Reveal } from '@/shared/components/motion/reveal';

type ServiceVariantBenefitsProps = {
  title: string;
  description: string;
  labels: [string, string, string, string];
  previousLabel: string;
  nextLabel: string;
};

const BENEFIT_ICONS: LucideIcon[] = [
  BicepsFlexed,
  PersonStanding,
  Activity,
  HeartPulse,
];

function BenefitItem({
  label,
  index,
}: Readonly<{ label: string; index: number }>) {
  const Icon = BENEFIT_ICONS[index];

  return (
    <div className="text-center text-slate-800">
      <Icon
        aria-hidden="true"
        strokeWidth={1.5}
        className="mx-auto size-16 text-slate-700"
      />
      <p className="mx-auto mt-5 max-w-52 text-sm leading-5 font-black tracking-wide uppercase">
        {label}
      </p>
    </div>
  );
}

export function ServiceVariantBenefits({
  title,
  description,
  labels,
  previousLabel,
  nextLabel,
}: Readonly<ServiceVariantBenefitsProps>) {
  const [activeIndex, setActiveIndex] = useState(0);

  function showPrevious() {
    setActiveIndex((current) => (current - 1 + labels.length) % labels.length);
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % labels.length);
  }

  return (
    <Reveal direction="up" distance={28} once>
      <section className="relative isolate overflow-hidden bg-slate-100 px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <Image
          src="/images/post-section-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover object-center opacity-15 grayscale"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-slate-100/85"
        />

        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 sm:text-3xl">
              {title}
            </h2>
            <p className="mt-5 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              {description}
            </p>
          </div>

          <div className="relative mt-10 min-h-36 sm:hidden">
            <BenefitItem label={labels[activeIndex]} index={activeIndex} />

            <button
              type="button"
              onClick={showPrevious}
              aria-label={previousLabel}
              className="absolute left-0 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center bg-slate-800/55 text-white transition hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <ChevronLeft aria-hidden="true" className="size-7" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label={nextLabel}
              className="absolute right-0 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center bg-slate-800/55 text-white transition hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <ChevronRight aria-hidden="true" className="size-7" />
            </button>

            <p aria-live="polite" className="sr-only">
              {activeIndex + 1} / {labels.length}: {labels[activeIndex]}
            </p>
          </div>

          <div className="mt-10 hidden grid-cols-2 gap-x-4 gap-y-9 sm:grid lg:mt-14 lg:grid-cols-4 lg:gap-8">
            {labels.map((label, index) => {
              return <BenefitItem key={label} label={label} index={index} />;
            })}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
