import { Check } from 'lucide-react';

import type { Locale } from '@/i18n/routing';
import type { PublicMembershipLevel } from '@/modules/memberships/types/membership.types';
import { Reveal } from '@/shared/components/motion/reveal';
import {
  getLocalizedDescription,
  getLocalizedName,
} from '@/shared/utils/localized-field';

type SelectedMembershipBenefitsProps = {
  level: PublicMembershipLevel;
  locale: Locale;
  heading: string;
  unavailableLabel: string;
  detailsLabel: string;
};

export function SelectedMembershipBenefits({
  level,
  locale,
  heading,
  unavailableLabel,
  detailsLabel,
}: Readonly<SelectedMembershipBenefitsProps>) {
  return (
    <Reveal direction="up" distance={24} once>
      <section className="bg-white px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-5">
            <h2 className="max-w-3xl text-2xl leading-tight font-black tracking-tight text-slate-950 uppercase sm:text-3xl lg:text-4xl">
              {heading}
            </h2>
            <span aria-hidden="true" className="mb-2 h-1 w-16 bg-red-700" />
          </div>

          {level.benefits.length === 0 ? (
            <div className="mt-8 border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center font-semibold text-slate-600">
              {unavailableLabel}
            </div>
          ) : (
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {level.benefits.map((benefit) => {
                const name = getLocalizedName(benefit, locale);
                const description = getLocalizedDescription(benefit, locale);

                return (
                  <article
                    key={benefit.id}
                    className="border border-slate-200 bg-slate-50 px-5 py-5"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                        <Check aria-hidden="true" className="size-4" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-extrabold leading-6 text-slate-900">
                          {name}
                        </h3>

                        {description ? (
                          <details className="group mt-3">
                            <summary className="cursor-pointer text-sm font-bold text-red-800 marker:text-red-700">
                              {detailsLabel}
                            </summary>
                            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-600">
                              {description}
                            </p>
                          </details>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </Reveal>
  );
}
