import { Check, X } from 'lucide-react';

import type { Locale } from '@/i18n/routing';
import type {
  PublicMembershipBenefit,
  PublicMembershipLevel,
} from '@/modules/memberships/types/membership.types';
import { membershipIncludesBenefit } from '@/modules/memberships/utils/membership-comparison';
import {
  getLocalizedDescription,
  getLocalizedName,
} from '@/shared/utils/localized-field';

type MobileMembershipComparisonProps = {
  selectedLevel: PublicMembershipLevel;
  comparisonLevel: PublicMembershipLevel;
  comparisonOptions: PublicMembershipLevel[];
  benefits: PublicMembershipBenefit[];
  locale: Locale;
  selectedLabel: string;
  compareWithLabel: string;
  includedLabel: string;
  notIncludedLabel: string;
  detailsLabel: string;
  noDifferencesLabel: string;
  onSelectComparisonLevel: (levelId: string) => void;
};

function InclusionStatus({
  included,
  label,
}: Readonly<{ included: boolean; label: string }>) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-bold ${
        included ? 'text-emerald-700' : 'text-slate-500'
      }`}
    >
      {included ? (
        <Check aria-hidden="true" className="size-4" />
      ) : (
        <X aria-hidden="true" className="size-4" />
      )}
      {label}
    </span>
  );
}

export function MobileMembershipComparison({
  selectedLevel,
  comparisonLevel,
  comparisonOptions,
  benefits,
  locale,
  selectedLabel,
  compareWithLabel,
  includedLabel,
  notIncludedLabel,
  detailsLabel,
  noDifferencesLabel,
  onSelectComparisonLevel,
}: Readonly<MobileMembershipComparisonProps>) {
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border border-white/25 bg-black/55 px-4 py-4 text-white">
          <p className="text-xs font-extrabold tracking-wide text-white/65 uppercase">
            {selectedLabel}
          </p>
          <p className="mt-2 font-black">
            {getLocalizedName(selectedLevel, locale)}
          </p>
        </div>

        <label className="block border border-white/25 bg-black/55 px-4 py-4 text-white">
          <span className="text-xs font-extrabold tracking-wide text-white/65 uppercase">
            {compareWithLabel}
          </span>
          <select
            value={comparisonLevel.id}
            onChange={(event) => onSelectComparisonLevel(event.target.value)}
            className="mt-2 min-h-11 w-full border border-white/30 bg-white px-3 text-sm font-bold text-slate-900 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30"
          >
            {comparisonOptions.map((level) => (
              <option key={level.id} value={level.id}>
                {getLocalizedName(level, locale)}
              </option>
            ))}
          </select>
        </label>
      </div>

      {benefits.length === 0 ? (
        <div className="mt-5 border border-white/25 bg-black/45 px-5 py-10 text-center font-semibold text-white">
          {noDifferencesLabel}
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {benefits.map((benefit) => {
            const selectedIncludes = membershipIncludesBenefit(
              selectedLevel,
              benefit.id,
            );
            const comparisonIncludes = membershipIncludesBenefit(
              comparisonLevel,
              benefit.id,
            );
            const description = getLocalizedDescription(benefit, locale);

            return (
              <article
                key={benefit.id}
                className="bg-white px-4 py-4 shadow-lg"
              >
                <h3 className="font-extrabold leading-6 text-slate-900">
                  {getLocalizedName(benefit, locale)}
                </h3>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold text-slate-500">
                      {getLocalizedName(selectedLevel, locale)}
                    </p>
                    <InclusionStatus
                      included={selectedIncludes}
                      label={
                        selectedIncludes ? includedLabel : notIncludedLabel
                      }
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500">
                      {getLocalizedName(comparisonLevel, locale)}
                    </p>
                    <InclusionStatus
                      included={comparisonIncludes}
                      label={
                        comparisonIncludes ? includedLabel : notIncludedLabel
                      }
                    />
                  </div>
                </div>

                {description ? (
                  <details className="mt-4 border-t border-slate-200 pt-3">
                    <summary className="cursor-pointer text-xs font-bold text-red-800 marker:text-red-700">
                      {detailsLabel}
                    </summary>
                    <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
                      {description}
                    </p>
                  </details>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
