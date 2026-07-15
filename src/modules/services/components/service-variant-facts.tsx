'use client';

import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Gauge,
  MapPinned,
  Timer,
  type LucideIcon,
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

import { Reveal } from '@/shared/components/motion/reveal';

export type ServiceVariantFact = {
  label: string;
  value: string;
};

type ServiceVariantFactsProps = {
  facts: [
    ServiceVariantFact,
    ServiceVariantFact,
    ServiceVariantFact,
    ServiceVariantFact,
  ];
  previousLabel: string;
  nextLabel: string;
};

const FACT_ICONS: LucideIcon[] = [Timer, Flame, MapPinned, Gauge];
const FACT_IMAGES = [
  '/images/card-1.jpg',
  '/images/card-2.jpg',
  '/images/card-3.jpg',
  '/images/card-4.jpg',
] as const;

function FactCard({
  fact,
  index,
}: Readonly<{ fact: ServiceVariantFact; index: number }>) {
  const Icon = FACT_ICONS[index];

  return (
    <article className="relative isolate flex aspect-3/4 h-full flex-col items-center justify-center overflow-hidden bg-slate-950 px-5 py-8 text-center text-white shadow-lg">
      <Image
        src={FACT_IMAGES[index]}
        alt=""
        fill
        sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 50vw, 25vw"
        className="-z-30 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-linear-to-t from-black/90 via-black/55 to-black/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.24),transparent_48%)]"
      />

      <Icon
        aria-hidden="true"
        strokeWidth={1.6}
        className="size-14 text-white drop-shadow-md"
      />
      <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.14em] text-white/80">
        {fact.label}
      </p>
      <p className="mt-3 max-w-full text-xl font-black leading-snug break-words text-balance drop-shadow-md">
        {fact.value}
      </p>
    </article>
  );
}

export function ServiceVariantFacts({
  facts,
  previousLabel,
  nextLabel,
}: Readonly<ServiceVariantFactsProps>) {
  const [activeIndex, setActiveIndex] = useState(0);

  function showPrevious() {
    setActiveIndex((current) => (current - 1 + facts.length) % facts.length);
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % facts.length);
  }

  return (
    <section className="bg-white px-5 pb-14 sm:px-8 sm:pb-16 lg:pb-20">
      <div className="relative mx-auto max-w-md sm:hidden">
        <FactCard fact={facts[activeIndex]} index={activeIndex} />

        <button
          type="button"
          onClick={showPrevious}
          aria-label={previousLabel}
          className="absolute left-0 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center bg-black/45 text-white transition hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ChevronLeft aria-hidden="true" className="size-7" />
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label={nextLabel}
          className="absolute right-0 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center bg-black/45 text-white transition hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ChevronRight aria-hidden="true" className="size-7" />
        </button>

        <p aria-live="polite" className="sr-only">
          {activeIndex + 1} / {facts.length}: {facts[activeIndex].label},{' '}
          {facts[activeIndex].value}
        </p>
      </div>

      <div className="mx-auto hidden max-w-6xl gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact, index) => {
          return (
            <Reveal
              key={fact.label}
              direction="up"
              distance={24}
              delay={index * 0.06}
              once
              className="h-full"
            >
              <FactCard fact={fact} index={index} />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
